import type { Locator } from '@playwright/test';
import { expect, tc, test } from '../../../fixtures/test.js';
import { APP_MENU_STORY_IDS } from '../../../pages/app-menu.page.js';

/** The logo painted: a visible SVG with a real box, not an empty shell. */
async function expectLogoPainted(logo: Locator): Promise<void> {
  const svg = logo.locator('svg');
  await expect(svg).toBeVisible();
  const box = await svg.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(0);
  expect(box?.height ?? 0).toBeGreaterThan(0);
}

test.describe('Logo inside hosts', () => {
  test(
    'should load the logo inside the navbar',
    tc('logo-hosts-1'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();

      await expect(navbarPage.embeddedLogo).toBeVisible();
      await expectLogoPainted(navbarPage.embeddedLogo);
    }
  );

  test(
    'should load an emblem logo for every app in the app menu list',
    tc('logo-hosts-2'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoDefault();

      const logos = appMenuPage.logos;
      await expect(logos).toHaveCount(await appMenuPage.host.getByRole('listitem').count());
      const count = await logos.count();
      expect(count).toBeGreaterThan(0);
      for (let index = 0; index < count; index += 1) {
        await expectLogoPainted(logos.nth(index));
      }
    }
  );

  test(
    'should load an emblem logo for every app in the app menu grid',
    tc('logo-hosts-3'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoStory({ storyId: APP_MENU_STORY_IDS.grid });

      const logos = appMenuPage.logos;
      await expect(logos).toHaveCount(await appMenuPage.host.getByRole('listitem').count());
      const count = await logos.count();
      expect(count).toBeGreaterThan(0);
      for (let index = 0; index < count; index += 1) {
        await expectLogoPainted(logos.nth(index));
      }
    }
  );
});
