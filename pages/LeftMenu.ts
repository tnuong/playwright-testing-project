import { Page, Locator } from "@playwright/test";

export class LeftMenu {
    readonly page: Page;

    readonly pimMenuItem: Locator;
    readonly leaveMenuItem: Locator;
    readonly attendanceMenuItem: Locator;

// constructor


    constructor(page: Page) {
        this.page = page;
        this.pimMenuItem = page.getByRole('link', { name: 'PIM', exact: true });
        this.leaveMenuItem = page.locator('.oxd-main-menu-item').filter({ hasText: 'Leave' });
        this.attendanceMenuItem = page.locator('.oxd-main-menu-item').filter({ hasText: 'Time' });

    }
}