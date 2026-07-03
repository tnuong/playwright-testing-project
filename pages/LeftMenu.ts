import { Page, Locator } from "@playwright/test";
export class LeftMenu {
    readonly page: Page;
    // ===== LOCATORS =====
    readonly pimMenuItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimMenuItem = page.getByRole('link', { name: 'PIM' });
    }
}
