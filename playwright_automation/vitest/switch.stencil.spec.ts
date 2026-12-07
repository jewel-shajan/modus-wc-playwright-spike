/**
 * Vitest parity sketch for Switch vs Playwright. Deep cases use Stencil
 * `newSpecPage` in `modus-wc-switch.spec.ts` (orchestrated by test:switch-comparison).
 */
import { defineCustomElements } from '../../dist/loader/index.js';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';

describe('modus-wc-switch (Vitest parity sketch)', () => {
  beforeAll(() => {
    defineCustomElements();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it.skip('switch-props-1 — size lg (Playwright parity)', () => {});

  it.skip('switch-props-2 — label for/id (Playwright parity)', () => {});

  it.skip('switch-props-4 — inputChange (Playwright parity)', () => {});

  it.skip('switch-a11y — axe six themes (Playwright parity)', () => {});

  it('should mount the Switch host from dist (smoke)', async () => {
    document.body.innerHTML = '<modus-wc-switch></modus-wc-switch>';
    await customElements.whenDefined('modus-wc-switch');
    expect(document.querySelector('modus-wc-switch')).toBeTruthy();
  });
});