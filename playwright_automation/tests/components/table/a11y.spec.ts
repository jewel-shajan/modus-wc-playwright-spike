import { runAxeOnStory } from '../../../fixtures/a11y.js';
import {
  annotateKnownDefect,
  expectKnownDefect,
} from '../../../fixtures/known-defect.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

test.describe('Table accessibility', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should pass axe on the default render in ${theme}`,
      tc(`table-a11y-${theme}`),
      async ({ tablePage, page }, testInfo) => {
        await tablePage.gotoDefault({}, theme);
        await runAxeOnStory(page, testInfo, {
          context: tablePage.hostSelector,
          theme,
        });
      }
    );
  }

  test(
    'should pass axe after a column is sorted',
    {
      ...tc('table-a11y-sorted'),
      ...annotateKnownDefect('table-sorted-header-axe'),
    },
    async ({ tablePage, page }, testInfo) => {
      expectKnownDefect('table-sorted-header-axe');

      await tablePage.gotoStory({ storyId: tablePage.storyIds.sorting });
      await tablePage.sortHeader('Name').click();
      await expect(tablePage.sortHeader('Name')).toHaveAttribute(
        'aria-sort',
        'ascending'
      );
      await runAxeOnStory(page, testInfo, { context: tablePage.hostSelector });
    }
  );
});
