import { Page, Locator } from '@playwright/test';

export class AttendancePage {
    readonly page: Page;

    // ===== LOCATORS =====
    readonly attendanceDropdown: Locator;
    readonly punchInOutItem: Locator;
    readonly punchInButton: Locator;
    readonly punchOutButton: Locator;
    readonly messageSuccess: Locator;

    constructor(page: Page) {
        this.page = page;


        this.punchInOutItem = page.getByRole('menuitem', {
            name: 'Punch In/Out'
        });

        this.punchInButton = page.getByRole('button', {
            name: 'In'
        });

        this.punchOutButton = page.getByRole('button', {
            name: 'Out'
        });
        this.messageSuccess = page.getByText('Successfully Saved');
       this.attendanceDropdown = page
    .locator('span.oxd-topbar-body-nav-tab-item')
    .nth(1);
    }
    

    // ===== ACTIONS =====

    async openPunchInOut() {
        await this.punchInOutItem.click();
    }
    async clickattendanceDropdown() {
        await this.attendanceDropdown.click();
    }
    async clickPunchIn() {
        await this.punchInButton.click();
    }

    async clickPunchOut() {
        await this.punchOutButton.click();
    }
    async isMessageSuccessVisible() {
        return await this.messageSuccess.isVisible();
    }

}