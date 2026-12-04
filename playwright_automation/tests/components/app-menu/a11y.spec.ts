import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { tc, test } from '../../../fixtures/test.js';

test.describe('App Menu accessibility', () => {
  test(
    'should pass axe on the default list render',
    tc('app-menu-a11y-1'),
    async ({ appMenuPage, page }, testInfo) => {
      // Each list row is a listitem that wraps a menu with menuitemradio items.
      // Axe reports aria-required-parent, nested-interactive, and related rules.
      // Remove this line when the menu structure is corrected.
      test.fail(
        true,
        'App menu list nests listitem rows around modus-wc-menu menuitemradio items'
      );

      await appMenuPage.gotoDefault();
      await runAxeOnStory(page, testInfo, {
        context: appMenuPage.hostSelector,
      });
    }
  );
});