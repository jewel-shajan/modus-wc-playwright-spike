import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  render,
} from '@stencil/vitest';
import { page, userEvent } from '@vitest/browser/context';
import axe from 'axe-core';
import { setAssetPath } from '../../dist/components/index.js';
import { defineCustomElements } from '../../dist/loader/index.js';
import '../../dist/modus-wc-styles.css';
import { MODUS_THEMES } from '../fixtures/themes.js';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

beforeAll(async () => {
  setAssetPath(new URL('../../dist/esm/', import.meta.url).href);
  await defineCustomElements(window);
});

beforeEach(() => {
  document.documentElement.dataset.theme = 'modus-modern-light';
});

function inputOf(host: HTMLElement): HTMLInputElement {
  const input = host.querySelector('input[type="checkbox"]');
  if (!(input instanceof HTMLInputElement)) {
    throw new Error('Switch input was not rendered');
  }
  return input;
}

describe('Switch with @stencil/vitest', () => {
  for (const theme of MODUS_THEMES) {
    for (const disabled of [false, true]) {
      it(`passes axe in ${theme} when ${disabled ? 'disabled' : 'enabled'}`, async () => {
        document.documentElement.dataset.theme = theme;
        const { root } = await render(
          `<modus-wc-switch label="Notifications" ${disabled ? 'disabled' : ''}></modus-wc-switch>`
        );
        expect(document.documentElement.dataset.theme).toBe(theme);
        expect(inputOf(root).disabled).toBe(disabled);
        const results = await axe.run(root, {
          runOnly: { type: 'tag', values: WCAG_TAGS },
        });
        expect(results.violations).toEqual([]);
      });
    }
  }

  it('exposes an accessible checked switch', async () => {
    await render(
      '<modus-wc-switch label="Alerts" value="true"></modus-wc-switch>'
    );
    await expect
      .element(page.getByRole('switch', { name: 'Alerts', checked: true }))
      .toBeVisible();
  });

  it('toggles with Space and emits inputChange', async () => {
    const { root, spyOnEvent } = await render(
      '<modus-wc-switch label="Keys"></modus-wc-switch>'
    );
    const input = inputOf(root);
    const change = spyOnEvent('inputChange');
    input.focus();
    await userEvent.keyboard(' ');
    expect(input.checked).toBe(true);
    expect(change.length).toBe(1);
    expect((change.firstEvent?.detail as InputEvent).target).toBe(input);
  });

  it('shows a focus-visible outline after Tab', async () => {
    const { root } = await render(
      '<modus-wc-switch label="Focus"></modus-wc-switch>'
    );
    const input = inputOf(root);
    document.body.focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(input);
    expect(parseFloat(getComputedStyle(input).outlineWidth)).toBeGreaterThan(0);
  });

  it('reduces opacity when disabled', async () => {
    document.documentElement.dataset.theme = 'modus-classic-light';
    const { root } = await render(
      '<modus-wc-switch label="Disabled" disabled></modus-wc-switch>'
    );
    const input = inputOf(root);
    expect(input.disabled).toBe(true);
    expect(parseFloat(getComputedStyle(input).opacity)).toBeLessThanOrEqual(
      0.5
    );
  });

  it('updates the size', async () => {
    const { root, setProps } = await render(
      '<modus-wc-switch></modus-wc-switch>'
    );
    await setProps({ size: 'lg' });
    expect(inputOf(root).classList.contains('modus-wc-toggle-lg')).toBe(true);
  });

  it('associates the label with the input', async () => {
    const { root } = await render(
      '<modus-wc-switch label="Power" input-id="switch-power"></modus-wc-switch>'
    );
    const input = inputOf(root);
    const label = root.querySelector('label');
    expect(input.id).toBe('switch-power');
    expect(label?.htmlFor).toBe('switch-power');
    expect(label?.textContent).toBe('Power');
    await expect
      .element(page.getByRole('switch', { name: 'Power' }))
      .toBeVisible();
  });

  it('updates checked and indeterminate state', async () => {
    const { root, setProps } = await render(
      '<modus-wc-switch></modus-wc-switch>'
    );
    await setProps({ value: true });
    expect(inputOf(root).checked).toBe(true);
    await setProps({ value: false });
    expect(inputOf(root).checked).toBe(false);
    await setProps({ indeterminate: true });
    expect(inputOf(root).indeterminate).toBe(true);
  });

  it('emits inputChange on click', async () => {
    const { root, spyOnEvent } = await render(
      '<modus-wc-switch></modus-wc-switch>'
    );
    const input = inputOf(root);
    const change = spyOnEvent('inputChange');
    await userEvent.click(input);
    expect(input.checked).toBe(true);
    expect(change.length).toBe(1);
    expect((change.firstEvent?.detail as InputEvent).target).toBe(input);
  });

  it('does not emit inputChange for a disabled switch', async () => {
    const { root, spyOnEvent } = await render(
      '<modus-wc-switch disabled></modus-wc-switch>'
    );
    const input = inputOf(root);
    const change = spyOnEvent('inputChange');
    expect(input.disabled).toBe(true);
    input.click();
    expect(input.checked).toBe(false);
    expect(change.length).toBe(0);
  });

  it('emits focus and blur during a keyboard focus cycle', async () => {
    const { root, spyOnEvent } = await render(
      '<modus-wc-switch></modus-wc-switch>'
    );
    const input = inputOf(root);
    const focus = spyOnEvent('inputFocus');
    const blur = spyOnEvent('inputBlur');
    document.body.focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(input);
    expect(focus.length).toBe(1);
    await userEvent.tab({ shift: true });
    expect(document.activeElement).not.toBe(input);
    expect(blur.length).toBe(1);
  });
});
