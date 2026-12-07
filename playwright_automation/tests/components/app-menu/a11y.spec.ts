import { runAxeOnStory } from '../../../fixtures/a11y.js';
import {
  annotateKnownDefect,
  expectKnownDefect,
} from '../../../fixtures/known-defect.js';
import { tc, test } from '../../../fixtures/test.js';

test.describe('App Menu accessibility', () => {
  test(
    'should pass axe on the default list render',
    {
      ...tc('app-menu-a11y-1'),
      ...annotateKnownDefect('app-menu-list-axe'),
    },
    async ({ appMenuPage, page }, testInfo) => {
      expectKnownDefect('app-menu-list-axe');

      await appMenuPage.gotoDefault();
      await runAxeOnStory(page, testInfo, {
        context: appMenuPage.hostSelector,
      });
    }
  );
});