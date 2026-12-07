#!/usr/bin/env node
/**
 * Append one metrics row to playwright_automation/.agent/metrics.jsonl.
 * Zero runtime dependencies; reads JUnit XML and env metadata only.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const AGENT_DIR = join(ROOT, '.agent');
const DEFAULT_JUNIT = join(ROOT, 'reports', 'results.xml');

function parseArgs(argv) {
  const out = {
    junit: DEFAULT_JUNIT,
    runKind: process.env.METRICS_RUN_KIND ?? 'local',
    runner: process.env.METRICS_RUNNER ?? 'playwright',
    durationMs: Number(process.env.METRICS_DURATION_MS ?? 0),
    tokens: Number(process.env.CURSOR_TOKENS_USED ?? 0),
    healOutcome: process.env.HEAL_OUTCOME ?? '',
    linesGenerated: Number(process.env.QA_LINES_GENERATED ?? 0),
    linesRewritten: Number(process.env.QA_LINES_REWRITTEN ?? 0),
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--junit') out.junit = argv[++i];
    else if (a === '--run-kind') out.runKind = argv[++i];
    else if (a === '--runner') out.runner = argv[++i];
    else if (a === '--duration-ms') out.durationMs = Number(argv[++i]);
    else if (a === '--tokens') out.tokens = Number(argv[++i]);
    else if (a === '--heal-outcome') out.healOutcome = argv[++i];
    else if (a === '--lines-generated') out.linesGenerated = Number(argv[++i]);
    else if (a === '--lines-rewritten') out.linesRewritten = Number(argv[++i]);
  }
  return out;
}

function sumAttr(xml, tag, attr) {
  const re = new RegExp(`<${tag}[^>]*\\s${attr}="(\\d+)"`, 'g');
  let total = 0;
  let m;
  while ((m = re.exec(xml))) total += Number(m[1]);
  return total;
}

function parseJUnit(path) {
  if (!existsSync(path)) {
    return { tests: 0, failures: 0, skipped: 0, flakes: 0, passRate: 0 };
  }
  const xml = readFileSync(path, 'utf8');
  const tests = sumAttr(xml, 'testsuite', 'tests');
  const failures = sumAttr(xml, 'testsuite', 'failures');
  const skipped = sumAttr(xml, 'testsuite', 'skipped');
  const flakes = (xml.match(/<flaky/g) ?? []).length;
  const passed = Math.max(0, tests - failures - skipped);
  const passRate = tests > 0 ? passed / tests : 0;
  return { tests, failures, skipped, flakes, passRate };
}

export function buildMetricsRow(options) {
  const junit = parseJUnit(options.junit);
  const rewriteShare =
    options.linesGenerated > 0
      ? options.linesRewritten / options.linesGenerated
      : 0;
  return {
    ts: new Date().toISOString(),
    runKind: options.runKind,
    runner: options.runner,
    passRate: junit.passRate,
    flakeCount: junit.flakes,
    tests: junit.tests,
    failures: junit.failures,
    skipped: junit.skipped,
    durationMs: options.durationMs,
    timeToGreenMs: junit.failures === 0 ? options.durationMs : null,
    healOutcome: options.healOutcome || null,
    reviewerRewriteShare: rewriteShare,
    tokens: options.tokens,
    junit: options.junit,
  };
}

function main() {
  const options = parseArgs(process.argv);
  const row = buildMetricsRow(options);
  mkdirSync(AGENT_DIR, { recursive: true });
  const outPath = join(AGENT_DIR, 'metrics.jsonl');
  appendFileSync(outPath, `${JSON.stringify(row)}\n`);
  console.log(JSON.stringify(row, null, 2));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}