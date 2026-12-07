import { openDocsStory } from '../../../fixtures/showCodeFixture.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { APP_MENU_STORY_IDS } from '../../../pages/app-menu.page.js';

test.describe('App Menu stories', () => {
  test(
    'should render the default list story with app rows and logos',
    tc('app-menu-stories-1'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoDefault();

      await expect(appMenuPage.host).toBeVisible();
      await expect(
        appMenuPage.host.getByRole('heading', { name: 'Trimble Apps' })
      ).toBeVisible();
      const rowCount = await appMenuPage.appRows.count();
      expect(rowCount).toBeGreaterThan(0);
      await expect(appMenuPage.logos).toHaveCount(rowCount);
    }
  );

  test(
    'should render the grid layout story with one emblem per app',
    tc('app-menu-stories-2'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoStory({ storyId: APP_MENU_STORY_IDS.grid });

      const rowCount = await appMenuPage.appRows.count();
      expect(rowCount).toBeGreaterThan(0);
      await expect(appMenuPage.logos).toHaveCount(rowCount);
      await expect(
        appMenuPage.host.locator('.modus-wc-app-menu-grid')
      ).toBeVisible();
    }
  );

  test('should load autodocs for App Menu component', tc('app-menu-stories-3'), async ({
    page,
  }) => {
    await openDocsStory(page, APP_MENU_STORY_IDS.docs);
    await expect(
      page.getByRole('heading', { level: 1, name: /app menu/i })
    ).toBeVisible();
    await expect(page.getByText(/dual viewing/i)).toBeAttached();
  });
});