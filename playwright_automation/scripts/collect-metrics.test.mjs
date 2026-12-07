import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { describe, it } from 'node:test';
import { buildMetricsRow } from './collect-metrics.mjs';

describe('collect-metrics', () => {
  it('parses junit pass rate', () => {
    const dir = mkdtempSync(join(tmpdir(), 'metrics-'));
    const junit = join(dir, 'results.xml');
    writeFileSync(
      junit,
      `<testsuites><testsuite tests="10" failures="1" skipped="0" /></testsuites>`
    );
    const row = buildMetricsRow({
      junit,
      runKind: 'ci',
      runner: 'playwright',
      durationMs: 120_000,
      tokens: 0,
      healOutcome: '',
      linesGenerated: 100,
      linesRewritten: 25,
    });
    assert.equal(row.tests, 10);
    assert.equal(row.failures, 1);
    assert.ok(Math.abs(row.passRate - 0.9) < 0.001);
    assert.equal(row.reviewerRewriteShare, 0.25);
  });
});