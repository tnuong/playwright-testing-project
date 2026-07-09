import { Page, Locator, expect } from '@playwright/test'; // ✅ import đúng chỗ

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ===== ELEMENT =====
    protected locator(selector: string): Locator {
        return this.page.locator(selector);
    }

    // ===== ACTIONS =====
    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async enterText(locator: Locator, value: string): Promise<void> {
        await locator.fill(value);
    }

    async clearAndEnterText(locator: Locator, value: string): Promise<void> {
        await locator.clear();
        await locator.fill(value);
    }

    async selectByText(locator: Locator, text: string): Promise<void> {
        await locator.selectOption({ label: text });
    }

    async selectByValue(locator: Locator, value: string): Promise<void> {
        await locator.selectOption({ value });
    }

    async selectByIndex(locator: Locator, index: number): Promise<void> {
        await locator.selectOption({ index });
    }

    async uploadFile(locator: Locator, filePath: string): Promise<void> {
        await locator.setInputFiles(filePath);
    }

    async hover(locator: Locator): Promise<void> {
        await locator.hover();
    }

    async doubleClick(locator: Locator): Promise<void> {
        await locator.dblclick();
    }

    async rightClick(locator: Locator): Promise<void> {
        await locator.click({ button: 'right' });
    }

    async check(locator: Locator): Promise<void> {
        await locator.check();
    }

    async uncheck(locator: Locator): Promise<void> {
        await locator.uncheck();
    }

    async clickButtonByName(buttonName: string): Promise<void> {
        // ✅ dùng getByRole thay vì XPath
        await this.page.getByRole('button', { name: buttonName }).click();
    }

    // ===== KEYBOARD =====
    async pressKey(locator: Locator, key: string): Promise<void> {
        await locator.press(key);
    }

    async pressEnter(locator: Locator): Promise<void> {
        await locator.press('Enter');
    }

    async pressTab(locator: Locator): Promise<void> {
        await locator.press('Tab');
    }

    // ===== GETTERS =====
    async getText(locator: Locator): Promise<string> {
        return (await locator.textContent()) ?? '';
    }

    async getValue(locator: Locator): Promise<string> {
        return await locator.inputValue();
    }

    async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
        return await locator.getAttribute(attribute);
    }

    // ===== STATE =====
    async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async isEnabled(locator: Locator): Promise<boolean> {
        return await locator.isEnabled();
    }

    async isChecked(locator: Locator): Promise<boolean> {
        return await locator.isChecked();
    }

    // ===== WAIT =====
    async waitForVisible(locator: Locator, timeout = 5000): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }

    async waitForHidden(locator: Locator, timeout = 5000): Promise<void> {
        await locator.waitFor({ state: 'hidden', timeout });
    }

    async waitForEnabled(locator: Locator, timeout = 5000): Promise<void> {
        await expect(locator).toBeEnabled({ timeout });
    }

    // ===== NAVIGATION =====
    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }

    async reload(): Promise<void> {
        await this.page.reload();
    }

    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    // ===== SCROLL =====
    async scrollIntoView(locator: Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }

    async scrollToTop(): Promise<void> {
        await this.page.keyboard.press('Control+Home');
    }

    async scrollToBottom(): Promise<void> {
        await this.page.keyboard.press('Control+End');
    }

    // ===== ALERT / DIALOG =====
    async acceptDialog(): Promise<void> {
        this.page.once('dialog', (dialog) => dialog.accept());
    }

    async dismissDialog(): Promise<void> {
        this.page.once('dialog', (dialog) => dialog.dismiss());
    }

    async getDialogMessage(): Promise<string> {
        return new Promise((resolve) => {
            this.page.once('dialog', (dialog) => {
                resolve(dialog.message());
                dialog.dismiss();
            });
        });
    }

    // ===== IFRAME =====
    getFrameLocator(frameSelector: string) {
        return this.page.frameLocator(frameSelector);
    }

    // ===== SCREENSHOT =====
    async takeScreenshot(path?: string): Promise<Buffer> {
        return await this.page.screenshot({ path, fullPage: true });
    }

    async takeElementScreenshot(locator: Locator, path?: string): Promise<Buffer> {
        return await locator.screenshot({ path });
    }
}