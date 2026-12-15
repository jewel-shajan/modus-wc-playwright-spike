import { expect, test } from '@playwright/test';

/**
 * One Storybook smoke pass. STORYBOOK_SMOKE_FILTER limits story ids (default
 * components-forms-switch). Set it to * to walk every story in index.json.
 * Story ids use the Storybook title, not the custom-element tag.
 */
test('hydrates Storybook stories without page errors', async ({ page, request, baseURL }) => {
  const filter = process.env.STORYBOOK_SMOKE_FILTER ?? 'components-forms-switch';
  const index = await request.get(`${baseURL}/index.json`);
  expect(index.ok()).toBeTruthy();
  const body = (await index.json()) as {
    entries: Record<string, { id: string; type?: string; title?: string }>;
  };
  const ids = Object.values(body.entries)
    .filter((entry) => entry.type === 'story')
    .filter((entry) => filter === '*' || entry.id.includes(filter) || (entry.title ?? '').includes(filter))
    .map((entry) => entry.id);
  expect(ids.length).toBeGreaterThan(0);

  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    // Static http-server 404s (favicon, manager chunks) are not component failures.
    if (text.startsWith('Failed to load resource:')) return;
    errors.push(text);
  });

  for (const id of ids) {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await expect(page.locator('body')).toHaveClass(/sb-show-main/);
    await expect(page.locator('.sb-show-errordisplay')).toHaveCount(0);
    await page.evaluate(async () => {
      const hosts = [...document.querySelectorAll('*')].filter(
        (node): node is HTMLElement & { componentOnReady: () => Promise<void> } =>
          node instanceof HTMLElement &&
          node.tagName.includes('-') &&
          typeof (node as { componentOnReady?: unknown }).componentOnReady === 'function'
      );
      await Promise.all(hosts.map((host) => host.componentOnReady()));
    });
  }

  expect(errors).toEqual([]);
});

for (const component of ['accordion', 'breadcrumbs', 'forms-select']) {
  test(`renders ${component} documentation without script errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto(`/iframe.html?id=components-${component}--docs&viewMode=docs`);
    await expect(page.locator('.sbdocs h1').first()).toBeVisible();
    await expect(page.locator('.docs-story').first()).toBeVisible();
    await page.waitForLoadState('networkidle');

    expect(errors).toEqual([]);
  });
}
