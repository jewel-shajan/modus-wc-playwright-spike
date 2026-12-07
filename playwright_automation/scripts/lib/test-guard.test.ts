import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { describe, it } from 'node:test';
import { scanPlaywrightGuards } from './test-guard.js';

describe('scanPlaywrightGuards', () => {
  it('flags raw test.fail without known-defect helper', () => {
    const root = mkdtempSync(join(tmpdir(), 'pw-guard-'));
    const dir = join(root, 'tests', 'components', 'x');
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, 'bad.spec.ts'),
      `import { test } from '@playwright/test';
test('x', async () => { test.fail(true, 'nope'); });`
    );
    const v = scanPlaywrightGuards(root);
    assert.ok(v.some((x) => x.rule === 'raw-test-fail'));
  });

  it('allows expectKnownDefect pattern', () => {
    const root = mkdtempSync(join(tmpdir(), 'pw-guard-'));
    const fixtures = join(root, 'fixtures');
    mkdirSync(fixtures, { recursive: true });
    writeFileSync(
      join(fixtures, 'known-defect.ts'),
      `export const KNOWN_DEFECTS = {
  'navbar-main-menu-outside-dismiss': {
    issue: 'trimble-oss/modus-wc-2.0#99',
    owner: '@trimble-oss/modus-wc-qa',
    summary: 'x',
  },
} as const;`
    );
    const dir = join(root, 'tests', 'components', 'x');
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, 'ok.spec.ts'),
      `import { test } from '../../../fixtures/test.js';
import { annotateKnownDefect, expectKnownDefect } from '../../../fixtures/known-defect.js';
test('x', annotateKnownDefect('navbar-main-menu-outside-dismiss'), async () => {
  expectKnownDefect('navbar-main-menu-outside-dismiss');
});`
    );
    const v = scanPlaywrightGuards(root).filter((x) => x.file.includes('ok'));
    assert.equal(v.length, 0);
  });
});