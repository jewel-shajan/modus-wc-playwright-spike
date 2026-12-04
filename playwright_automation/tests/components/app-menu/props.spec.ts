import { expectHostEvent } from '../../../assertions/events.js';
import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('App Menu props and events', () => {
  test(
    'should emit itemClick when a list row is pressed',
    tc('app-menu-props-1'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoDefault();

      const clicked = await expectHostEvent(
        appMenuPage.host,
        'itemClick',
        () => appMenuPage.appRows.first().click()
      );

      expect(clicked.detail).toEqual({ appName: 'trimble' });
    }
  );

  test(
    'should emit layoutChange when layout is set to grid',
    tc('app-menu-props-2'),
    async ({ appMenuPage }) => {
      await appMenuPage.gotoDefault();

      const changed = await expectHostEvent(
        appMenuPage.host,
        'layoutChange',
        () => appMenuPage.setLayout('grid')
      );

      expect(changed.detail).toEqual({ layout: 'grid' });
      await expect(
        appMenuPage.host.locator('.modus-wc-app-menu-grid')
      ).toBeVisible();
    }
  );
});