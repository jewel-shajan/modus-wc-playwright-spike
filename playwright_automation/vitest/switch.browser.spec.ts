/**
 * Switch in Vitest browser mode (headless Chromium). Mounts the Stencil dist
 * bundle directly. Storybook iframe, Controls, and Show code stay on the
 * global Storybook smoke test.
 */
import { userEvent } from '@vitest/browser/context';
import axe from 'axe-core';
import { setAssetPath } from '../../dist/components/index.js';
import { defineCustomElements } from '../../dist/loader/index.js';
import '../../dist/modus-wc-styles.css';
import { beforeAll, describe, expect, it } from 'vitest';

const THEMES = [
  'modus-modern-light',
  'modus-modern-dark',
  'modus-classic-light',
  'modus-classic-dark',
  'connect-light',
  'connect-dark',
] as const;

beforeAll(async () => {
  setAssetPath(new URL('../../dist/esm/', import.meta.url).href);
  await defineCustomElements(window);
});

function mount(html: string): HTMLElement {
  document.body.innerHTML = html;
  const host = document.querySelector('modus-wc-switch');
  if (!(host instanceof HTMLElement)) throw new Error('switch host missing');
  return host;
}

function checkbox(host: HTMLElement): HTMLInputElement {
  const input = host.querySelector('input[type="checkbox"]');
  if (!(input instanceof HTMLInputElement)) throw new Error('switch checkbox missing');
  return input;
}

async function ready(host: HTMLElement): Promise<void> {
  const withReady = host as HTMLElement & { componentOnReady?: () => Promise<void> };
  if (withReady.componentOnReady) await withReady.componentOnReady();
}

describe('modus-wc-switch browser', () => {
  it('renders the host, associates the label, and keeps the checkbox in light DOM', async () => {
    const host = mount('<modus-wc-switch label="Power" input-id="switch-power"></modus-wc-switch>');
    await ready(host);
    const input = checkbox(host);
    const label = host.querySelector('label');
    expect(host.shadowRoot).toBeNull();
    expect(input.id).toBe('switch-power');
    expect(label?.getAttribute('for')).toBe('switch-power');
    expect(label?.textContent).toContain('Power');
  });

  it('reflects size, disabled, checked, and indeterminate', async () => {
    const host = mount(
      '<modus-wc-switch aria-label="Size" size="lg" disabled value="true" indeterminate="true"></modus-wc-switch>'
    );
    await ready(host);
    const input = checkbox(host);
    expect(input.className).toContain('modus-wc-toggle-lg');
    expect(input.disabled).toBe(true);
    expect(input.checked).toBe(true);
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute('aria-checked')).toBe('mixed');
  });

  it('emits inputChange with detail.target.checked and toggles on Space', async () => {
    const host = mount('<modus-wc-switch aria-label="Keys"></modus-wc-switch>');
    await ready(host);
    const input = checkbox(host);
    const events: Event[] = [];
    host.addEventListener('inputChange', (event) => events.push(event));
    input.focus();
    await userEvent.keyboard(' ');
    expect(events.length).toBeGreaterThan(0);
    const detail = (events[0] as CustomEvent).detail as InputEvent;
    expect((detail.target as HTMLInputElement).checked).toBe(true);
    expect(input.checked).toBe(true);
  });

  it('does not emit inputChange when disabled', async () => {
    const host = mount('<modus-wc-switch disabled aria-label="Off"></modus-wc-switch>');
    await ready(host);
    const input = checkbox(host);
    const events: Event[] = [];
    host.addEventListener('inputChange', (event) => events.push(event));
    input.focus();
    await userEvent.keyboard(' ');
    expect(input.checked).toBe(false);
    expect(events).toHaveLength(0);
  });

  it('shows a focus-visible outline and passes axe', async () => {
    const host = mount('<modus-wc-switch label="Focus" input-id="switch-focus"></modus-wc-switch>');
    await ready(host);
    const input = checkbox(host);
    input.focus();
    const outline = getComputedStyle(input).outlineStyle;
    expect(outline === 'none' ? getComputedStyle(input).boxShadow : outline).not.toBe('none');
    const results = await axe.run(host, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } });
    expect(results.violations).toEqual([]);
  });

  it('resolves --rounded-badge on the host for every theme', async () => {
    const host = mount('<modus-wc-switch aria-label="Token"></modus-wc-switch>');
    await ready(host);
    for (const theme of THEMES) {
      document.documentElement.dataset.theme = theme;
      const value = getComputedStyle(host).getPropertyValue('--rounded-badge').trim();
      expect(value, theme).not.toBe('');
      expect(value).toBe('32px');
    }
  });
});
