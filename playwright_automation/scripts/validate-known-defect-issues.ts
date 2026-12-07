import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY = join(ROOT, 'fixtures', 'known-defect.ts');
const ISSUE_RE = /^([\w.-]+\/[\w.-]+)#(\d+)$/;

/** When VALIDATE_KNOWN_DEFECT_ISSUES=1, confirm registry issues exist and stay open. */
export function validateKnownDefectIssues(
  registryPath: string = REGISTRY
): string[] {
  const text = readFileSync(registryPath, 'utf8');
  const violations: string[] = [];
  for (const match of text.matchAll(/issue:\s*'([^']+)'/g)) {
    const ref = match[1];
    const parsed = ISSUE_RE.exec(ref);
    if (!parsed) {
      violations.push(`Invalid issue ref: ${ref}`);
      continue;
    }
    const [, repo, num] = parsed;
    if (num === '0') {
      continue;
    }
    try {
      const state = execFileSync(
        'gh',
        ['api', `repos/${repo}/issues/${num}`, '--jq', '.state'],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
      ).trim();
      if (state === 'CLOSED') {
        violations.push(
          `Issue ${ref} is closed — remove or update the known-defect entry`
        );
      }
    } catch {
      violations.push(`Issue ${ref} is missing or not visible to gh`);
    }
  }
  return violations;
}