import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { join, relative } from 'path';
import ts from 'typescript';

const ROOT = join(import.meta.dirname, '..', '..');
const ISSUE_RE = /^[\w.-]+\/[\w.-]+#\d+$/;

const TEST_MODIFIERS = new Set(['skip', 'fixme', 'fail']);

export type GuardViolation = {
  file: string;
  line: number;
  rule: string;
  detail: string;
};

function walkTsFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) {
      if (name === 'node_modules' || name === 'dist') continue;
      walkTsFiles(path, out);
    } else if (name.endsWith('.ts') && !name.endsWith('.d.ts')) {
      out.push(path);
    }
  }
  return out;
}

function modifierFromCall(call: ts.CallExpression): string | null {
  const chain: string[] = [];
  let current: ts.Expression = call.expression;
  while (ts.isPropertyAccessExpression(current)) {
    chain.unshift(current.name.text);
    current = current.expression;
  }
  if (!ts.isIdentifier(current) || current.text !== 'test') return null;
  if (chain.length === 1 && TEST_MODIFIERS.has(chain[0])) return chain[0];
  return null;
}

function callIsTestFail(call: ts.CallExpression): boolean {
  if (!ts.isPropertyAccessExpression(call.expression)) return false;
  return (
    call.expression.name.text === 'fail' &&
    ts.isIdentifier(call.expression.expression) &&
    call.expression.expression.text === 'test'
  );
}

function testCallOptions(call: ts.CallExpression): string {
  for (const arg of call.arguments) {
    if (ts.isArrowFunction(arg) || ts.isFunctionExpression(arg)) continue;
    if (ts.isStringLiteral(arg) || ts.isNoSubstitutionTemplateLiteral(arg)) {
      continue;
    }
    return arg.getText();
  }
  return '';
}

function enclosingTestCall(
  node: ts.Node,
  sourceFile: ts.SourceFile
): ts.CallExpression | undefined {
  let current: ts.Node | undefined = node;
  while (current) {
    if (
      ts.isCallExpression(current) &&
      modifierFromCall(current) === null &&
      ts.isIdentifier(current.expression) &&
      current.expression.text === 'test'
    ) {
      return current;
    }
    if (ts.isCallExpression(current) && modifierFromCall(current)) {
      return current;
    }
    current = current.parent;
  }
  return undefined;
}

function lineOf(node: ts.Node, sourceFile: ts.SourceFile): number {
  return sourceFile.getLineAndCharacterOfPosition(node.getStart()).line + 1;
}

/**
 * Single AST pass for skip / fixme / fail and known-defect annotations.
 */
function knownDefectIdsFromRegistry(baseDir: string): Set<string> {
  const registryPath = join(baseDir, 'fixtures', 'known-defect.ts');
  if (!existsSync(registryPath)) return new Set();
  const registry = readFileSync(registryPath, 'utf8');
  return new Set(
    [...registry.matchAll(/^\s{2}'([\w-]+)':/gm)].map((m) => m[1])
  );
}

export function scanPlaywrightGuards(baseDir: string = ROOT): GuardViolation[] {
  const violations: GuardViolation[] = [];
  const knownDefectIds = knownDefectIdsFromRegistry(baseDir);
  const files = walkTsFiles(join(baseDir, 'tests'));

  for (const filePath of files) {
    const text = readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(
      filePath,
      text,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS
    );
    const rel = relative(baseDir, filePath).replace(/\\/g, '/');

    const visit = (node: ts.Node): void => {
      if (ts.isCallExpression(node)) {
        const mod = modifierFromCall(node);
        if (mod === 'skip' || mod === 'fixme') {
          if (rel.startsWith('vitest/')) {
            ts.forEachChild(node, visit);
            return;
          }
          violations.push({
            file: rel,
            line: lineOf(node, sourceFile),
            rule: 'no-skip-fixme',
            detail: `test.${mod} is not allowed in committed specs`,
          });
        }
        if (mod === 'fail') {
          violations.push({
            file: rel,
            line: lineOf(node, sourceFile),
            rule: 'no-modifier-fail',
            detail:
              'Use expectKnownDefect() with annotateKnownDefect() instead of test.fail() modifier',
          });
        }
        if (callIsTestFail(node)) {
          const parentTest = enclosingTestCall(node, sourceFile);
          const optionsText = parentTest ? testCallOptions(parentTest) : '';
          const hasKnown =
            optionsText.includes('known-defect') ||
            optionsText.includes('annotateKnownDefect') ||
            text
              .slice(
                Math.max(0, node.getStart() - 400),
                node.getStart()
              )
              .includes('annotateKnownDefect');
          if (!hasKnown) {
            violations.push({
              file: rel,
              line: lineOf(node, sourceFile),
              rule: 'raw-test-fail',
              detail:
                'Raw test.fail() must use expectKnownDefect() from fixtures/known-defect.ts',
            });
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);

    for (const match of text.matchAll(
      /annotateKnownDefect\(\s*['"]([\w-]+)['"]\s*\)/g
    )) {
      const id = match[1];
      if (!knownDefectIds.has(id)) {
        violations.push({
          file: rel,
          line: lineOf(sourceFile.statements[0], sourceFile),
          rule: 'known-defect-unknown-id',
          detail: `Unknown known-defect id '${id}' — add it to fixtures/known-defect.ts`,
        });
      }
    }
  }

  const registryPath = join(baseDir, 'fixtures', 'known-defect.ts');
  if (existsSync(registryPath)) {
    const registry = readFileSync(registryPath, 'utf8');
    for (const issue of registry.matchAll(/issue:\s*'([^']+)'/g)) {
      if (!ISSUE_RE.test(issue[1])) {
        violations.push({
          file: 'fixtures/known-defect.ts',
          line: 1,
          rule: 'known-defect-issue',
          detail: `Invalid issue ref: ${issue[1]}`,
        });
      }
      if (issue[1].endsWith('#0')) {
        violations.push({
          file: 'fixtures/known-defect.ts',
          line: 1,
          rule: 'known-defect-issue-placeholder',
          detail:
            'Replace #0 placeholder issues with real GitHub issue numbers before required-check promotion',
        });
      }
    }
    for (const owner of registry.matchAll(/owner:\s*'([^']+)'/g)) {
      if (!owner[1].startsWith('@')) {
        violations.push({
          file: 'fixtures/known-defect.ts',
          line: 1,
          rule: 'known-defect-owner',
          detail: `Owner must be a GitHub team or user: ${owner[1]}`,
        });
      }
    }
  }

  return violations;
}

export function assertPlaywrightGuards(baseDir: string = ROOT): void {
  let violations = scanPlaywrightGuards(baseDir);
  if (process.env.STRICT_KNOWN_DEFECT_ISSUES !== '1') {
    violations = violations.filter(
      (v) => v.rule !== 'known-defect-issue-placeholder'
    );
  }
  if (violations.length === 0) return;
  const lines = violations.map(
    (v) => `${v.file}:${v.line} [${v.rule}] ${v.detail}`
  );
  throw new Error(`Playwright guard violations:\n${lines.join('\n')}`);
}