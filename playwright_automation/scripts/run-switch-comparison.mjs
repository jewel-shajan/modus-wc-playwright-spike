#!/usr/bin/env node
/**
 * Run Switch on Playwright vs Vitest (Stencil newSpecPage) and write comparison JSON + markdown.
 */
import { execFileSync, spawn } from 'child_process';
import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'fs';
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
  const localBin =
    cmd === 'npx' && args[0] === 'playwright'
      ? [process.execPath, join(ROOT, 'node_modules', '@playwright', 'test', 'cli.js'), ...args.slice(1)]
      : cmd === 'npx' && args[0] === 'vitest'
        ? [process.execPath, join(ROOT, 'node_modules', 'vitest', 'vitest.mjs'), ...args.slice(1)]
        : null;
  try {
    stdout = execFileSync(localBin ? localBin[0] : cmd, localBin ? localBin.slice(1) : args, {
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

function listPlaywrightSwitchTests(pwEnv = {}) {
  const out = run(
    'npx',
    ['playwright', 'test', '--list', '--project=chromium', 'components/switch'],
    ROOT,
    pwEnv
  );
  const totalMatch = /Total:\s+(\d+)\s+tests/i.exec(out.stdout);
  const count = totalMatch ? Number.parseInt(totalMatch[1], 10) : 0;
  return { ...out, listedTests: count };
}

const STORYBOOK_PORT = '6010';

function startStaticStorybookServer() {
  const staticStorybook = join(REPO, 'storybook-static');
  if (!existsSync(staticStorybook)) {
    return { env: {}, stop: () => {}, ready: false };
  }
  const url = `http://127.0.0.1:${STORYBOOK_PORT}`;
  const alreadyUp = (() => {
    try {
      execFileSync(
        process.execPath,
        ['-e', `fetch('${url}/index.json').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))`],
        { cwd: ROOT, stdio: 'ignore', timeout: 5_000 }
      );
      return true;
    } catch {
      return false;
    }
  })();
  const command = `npx --yes http-server@14.1.1 storybook-static -p ${STORYBOOK_PORT} -s`;
  const child = alreadyUp
    ? null
    : process.platform === 'win32'
      ? spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', command], {
          cwd: REPO,
          stdio: 'ignore',
        })
      : spawn('npx', ['--yes', 'http-server@14.1.1', 'storybook-static', '-p', STORYBOOK_PORT, '-s'], {
          cwd: REPO,
          stdio: 'ignore',
          detached: true,
        });
  if (child && process.platform !== 'win32') child.unref();
  const deadline = Date.now() + (alreadyUp ? 1_000 : 120_000);
  while (Date.now() < deadline) {
    try {
      execFileSync(process.execPath, ['-e', `fetch('${url}/index.json').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))`], {
        cwd: ROOT,
        stdio: 'ignore',
        timeout: 5_000,
      });
      return {
        ready: true,
        env: {
          CI: '1',
          PLAYWRIGHT_SKIP_WEBSERVER: '1',
          STORYBOOK_URL: url,
        },
        stop: () => {
          try {
            if (child && process.platform === 'win32') child.kill();
            else if (child) process.kill(-child.pid);
          } catch {
            /* ignore */
          }
        },
      };
    } catch {
      /* retry */
    }
  }
  return { ready: false, env: {}, stop: () => {}, error: `Timed out waiting for ${url}` };
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const junitPath = join(ROOT, 'reports', 'results.xml');
  if (existsSync(junitPath)) {
    try {
      unlinkSync(junitPath);
    } catch {
      /* ignore */
    }
  }

  const server = startStaticStorybookServer();
  let pw = { status: 1, durationMs: 0, stdout: 'storybook-static missing' };
  let list = { listedTests: 0, stdout: '' };
  if (server.ready === true) {
    try {
      pw = run(
        'npx',
        ['playwright', 'test', '--project=chromium', 'components/switch'],
        ROOT,
        server.env
      );
      list = listPlaywrightSwitchTests(server.env);
    } finally {
      server.stop();
    }
  }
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
    junit: join(ROOT, 'reports', 'vitest-results.xml'),
    runKind: 'comparison',
    runner: 'vitest-stencil-newSpecPage',
    durationMs: vitest.durationMs + stencilUnit.durationMs,
    tokens: 0,
    healOutcome: '',
    linesGenerated: 0,
    linesRewritten: 0,
  });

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
        : existsSync(join(REPO, 'storybook-static'))
          ? 'One runner failed in this snapshot — inspect exit codes in switch-runner-comparison.json.'
          : 'Build Storybook static output (npx storybook build from repo root), then re-run.',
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
| Heal / rewrite / tokens | n/a (baseline) | n/a (baseline) |
| Coverage depth | Storybook + axe + perf | Markup + shadow props (4 parity cases skipped until implemented) |

**Recommendation:** ${comparison.recommendation}

Puppeteer Stencil e2e is excluded (deprecated v4.43+, removed v5).
`;

  writeFileSync(OUT_MD, md);
  console.log(md);
}

main();