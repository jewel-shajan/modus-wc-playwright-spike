import type { Locator } from '@playwright/test';
import { BaseStorybookPage } from './base.page.js';

export const APP_MENU_STORY_IDS = {
  default: 'components-app-menu--default',
  grid: 'components-app-menu--grid-layout',
  docs: 'components-app-menu--docs',
} as const;

export class AppMenuPage extends BaseStorybookPage {
  readonly componentTag = 'modus-wc-app-menu';
  readonly hostSelector = 'modus-wc-app-menu';
  readonly storyIds = APP_MENU_STORY_IDS;

  /** One emblem logo per app, in list rows and in the grid. */
  get logos(): Locator {
    return this.host.locator('modus-wc-logo');
  }

  get appRows(): Locator {
    return this.host.getByRole('listitem');
  }

  async setLayout(layout: 'list' | 'grid'): Promise<void> {
    await this.setProp('layout', layout);
  }
}
