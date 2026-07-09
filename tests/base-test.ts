// tests/base-test.ts

import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { constant } from '../utils/constants';

type Pages = {
  basePage: BasePage;

};

export const test = base.extend<Pages>({
  basePage: async ({ page }, use) => {
    const basePage = new BasePage(page);
    await use(basePage);
  },

  
});

export { expect };

export default class BaseTest {
  protected basePage: BasePage;

  constructor(basePage: BasePage) {
    this.basePage = basePage;
  }

  public async init(link: string = constant.BASE_URL): Promise<void> {
    await this.basePage.navigateTo(link);
  }

  public async openHomePage(link: string = constant.BASE_URL): Promise<void> {
    await this.basePage.navigateTo(link);
  }

  public async getCurrentUrl(): Promise<string> {
    return await this.basePage.getCurrentUrl();
  }

  public async getTitle(): Promise<string> {
    return await this.basePage.getTitle();
  }
}