/**
 * Switch parity on Vitest + jsdom against `npm run build:ci` (`dist/loader`).
 * @vitest/browser and @stencil/vitest are not installed.
 * Gaps vs Playwright: layout, computed CSS tokens, six-theme axe contrast,
 * Storybook iframe/Controls, and Show code. jsdom does not apply the native
 * Space-activates-checkbox behavior, so the keyboard case sends keydown and
 * then click(), which is the activation Chromium performs for Space on a checkbox.
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { setAssetPath } from '../../dist/components/index.js';
import { defineCustomElements } from '../../dist/loader/index.js';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';

const esmDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../dist/esm/');

beforeAll(async () => {
  setAssetPath(pathToFileURL(esmDir).href);
  await defineCustomElements();
});

afterEach(() => {
  document.body.innerHTML = '';
});

async function mount(html: string): Promise<HTMLElement> {
  document.body.innerHTML = html;
  const host = document.querySelector('modus-wc-switch') as HTMLElement & {
    componentOnReady?: () => Promise<void>;
  };
  await customElements.whenDefined('modus-wc-switch');
  if (host.componentOnReady) await host.componentOnReady();
  else await new Promise((resolve) => setTimeout(resolve, 50));
  return host;
}

function checkbox(host: HTMLElement): HTMLInputElement {
  const input = host.querySelector('input[type="checkbox"]');
  if (!(input instanceof HTMLInputElement)) {
    throw new Error('switch checkbox missing');
  }
  return input;
}

describe('modus-wc-switch Vitest parity', () => {
  it('should render the default host and associate label with inputId', async () => {
    const host = await mount(
      '<modus-wc-switch label="Power" input-id="switch-power"></modus-wc-switch>'
    );
    const input = checkbox(host);
    const label = host.querySelector('label');
    expect(host).toBeTruthy();
    expect(input.id).toBe('switch-power');
    expect(label?.getAttribute('for')).toBe('switch-power');
    expect(label?.textContent).toContain('Power');
  });

  it('should reflect size, disabled, value, and indeterminate', async () => {
    const host = await mount(
      '<modus-wc-switch aria-label="Size" size="lg" disabled value="true" indeterminate="true"></modus-wc-switch>'
    );
    const input = checkbox(host);
    expect(input.className).toContain('modus-wc-toggle-lg');
    expect(input.disabled).toBe(true);
    expect(input.checked).toBe(true);
    expect(input.indeterminate).toBe(true);
  });

  it('should emit inputChange with detail.target.checked on click', async () => {
    const host = await mount('<modus-wc-switch aria-label="Click"></modus-wc-switch>');
    const input = checkbox(host);
    const events: Event[] = [];
    host.addEventListener('inputChange', (event) => events.push(event));
    input.click();
    expect(events.length).toBeGreaterThan(0);
    const detail = (events[0] as CustomEvent).detail as InputEvent;
    expect((detail.target as HTMLInputElement).checked).toBe(true);
  });

  it('should toggle on Space when enabled and stay silent when disabled', async () => {
    const host = await mount('<modus-wc-switch aria-label="Keys"></modus-wc-switch>');
    const input = checkbox(host);
    const events: Event[] = [];
    host.addEventListener('inputChange', (event) => events.push(event));
    input.focus();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    input.click();
    expect(events.length).toBeGreaterThan(0);
    expect((events[0] as CustomEvent<InputEvent>).detail.target).toBe(input);

    document.body.innerHTML = '';
    const offHost = await mount(
      '<modus-wc-switch disabled aria-label="Keys off"></modus-wc-switch>'
    );
    const off = checkbox(offHost);
    const silent: Event[] = [];
    offHost.addEventListener('inputChange', (event) => silent.push(event));
    const before = off.checked;
    off.focus();
    off.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    off.click();
    expect(off.disabled).toBe(true);
    expect(off.checked).toBe(before);
    expect(silent).toHaveLength(0);
  });
});
