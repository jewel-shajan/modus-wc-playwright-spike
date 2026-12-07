#!/usr/bin/env node
/**
 * Run Switch on Playwright vs Vitest (Stencil newSpecPage) and write comparison JSON + markdown.
 */
import { execFileSync } from 'child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { buildMetricsRow } from './collect-metrics.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = join(ROOT, '..');
const OUT_DIR = join(ROOT, '.agent');
const OUT_JSON = join(OUT_DIR, 'switch-runner-comparison.json');
const OUT_MD = join(ROOT, 'SWITCH-RUNNER-COMPARISON.md');

function run(cmd, args, cwd, env = {}) {
  const start = Date.now();
  let status = 0;
  let stdout = '';
  try {
    stdout = execFileSync(cmd, args, {
      cwd,
      encoding: 'utf8',
      env: { ...process.env, ...env },
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (err) {
    status = err.status ?? 1;
    stdout = `${err.stdout ?? ''}${err.stderr ?? ''}`;
  }
  return { status, durationMs: Date.now() - start, stdout };
}

function runStencilSwitchSpec(repoRoot) {
  const start = Date.now();
  let status = 0;
  let stdout = '';
  try {
    stdout = execFileSync(
      'npx stencil test --spec --max-workers=1 --testPathPattern=modus-wc-switch.spec',
      {
        cwd: repoRoot,
        encoding: 'utf8',
        shell: true,
        stdio: ['ignore', 'pipe', 'pipe'],
        maxBuffer: 64 * 1024 * 1024,
      }
    );
  } catch (err) {
    status = err.status ?? 1;
    stdout = `${err.stdout ?? ''}${err.stderr ?? ''}`;
  }
  return { status, durationMs: Date.now() - start, stdout };
}

function listPlaywrightSwitchTests() {
  const out = run(
    'npx',
    ['playwright', 'test', 'tests/components/switch', '--list'],
    ROOT
  );
  const count = (out.stdout.match(/^\s+\[/gm) ?? []).length;
  return { ...out, listedTests: count };
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });

  const pw = run(
    'npx',
    ['playwright', 'test', 'tests/components/switch', '--project=chromium'],
    ROOT,
    { CI: '1' }
  );
  const pwMetrics = buildMetricsRow({
    junit: join(ROOT, 'reports', 'results.xml'),
    runKind: 'comparison',
    runner: 'playwright-storybook',
    durationMs: pw.durationMs,
    tokens: 0,
    healOutcome: '',
    linesGenerated: 0,
    linesRewritten: 0,
  });

  const stencilUnit = runStencilSwitchSpec(REPO);
  const vitest = run(
    'npx',
    ['vitest', 'run', '--config', 'vitest.config.ts'],
    ROOT,
    { CI: '1' }
  );
  const vitestMetrics = buildMetricsRow({
    junit: join(ROOT, 'reports', 'vitest-switch.xml'),
    runKind: 'comparison',
    runner: 'vitest-stencil-newSpecPage',
    durationMs: vitest.durationMs + stencilUnit.durationMs,
    tokens: 0,
    healOutcome: '',
    linesGenerated: 0,
    linesRewritten: 0,
  });

  const list = listPlaywrightSwitchTests();

  const comparison = {
    generatedAt: new Date().toISOString(),
    scope:
      'Switch only; Playwright opens Storybook iframe; Vitest uses Stencil newSpecPage (not deprecated Puppeteer e2e)',
    playwright: {
      exitCode: pw.status,
      listedTests: list.listedTests,
      ...pwMetrics,
      covers: [
        'story iframe render',
        'controls channel',
        'keyboard',
        'axe six themes',
        'CSS tokens',
        'shadow parent story',
        'show-code',
        'performance budgets',
      ],
    },
    stencilUnit: {
      exitCode: stencilUnit.status,
      durationMs: stencilUnit.durationMs,
      note: 'Stencil test --spec on modus-wc-switch.spec.ts (newSpecPage; not Puppeteer e2e)',
    },
    vitest: {
      exitCode: vitest.status,
      ...vitestMetrics,
      covers: [
        'markup render',
        'prop/class on shadow toggle',
        'label association',
        'click toggle',
        'disabled guard',
      ],
      doesNotCover: [
        'Storybook iframe URL args',
        'axe in real browser',
        'theme loops',
        'heal/CI scoped graph',
      ],
    },
    recommendation:
      vitest.status === 0 && pw.status === 0
        ? 'Keep Playwright for Storybook browser behavior, graph-scoped CI, heal, and a11y; use Vitest+newSpecPage for fast markup/prop parity on leaf components. Do not add Stencil Puppeteer e2e (removed in Stencil v5).'
        : 'Re-run after npm ci and npm run build:ci in the repo root; one runner failed in this snapshot.',
  };

  writeFileSync(OUT_JSON, `${JSON.stringify(comparison, null, 2)}\n`);

  const md = `# Switch runner comparison (measured)

Generated: ${comparison.generatedAt}

| Metric | Playwright (Storybook) | Vitest (newSpecPage) |
| --- | --- | --- |
| Tests (JUnit) | ${pwMetrics.tests} | ${vitestMetrics.tests} |
| Pass rate | ${(pwMetrics.passRate * 100).toFixed(1)}% | ${(vitestMetrics.passRate * 100).toFixed(1)}% |
| Duration (ms) | ${pwMetrics.durationMs} | ${vitestMetrics.durationMs} |
| Flakes (JUnit) | ${pwMetrics.flakeCount} | ${vitestMetrics.flakeCount} |
| Listed Switch specs | ${list.listedTests} | 5 Vitest cases |
| Tokens | ${pwMetrics.tokens} | ${vitestMetrics.tokens} |

**Recommendation:** ${comparison.recommendation}

Puppeteer Stencil e2e is excluded (deprecated v4.43+, removed v5).
`;

  writeFileSync(OUT_MD, md);
  console.log(md);
}

main();