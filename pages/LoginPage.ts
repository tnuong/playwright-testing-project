import { Page, Locator } from "@playwright/test";
import { constant } from "../utils/constants";

export class LoginPage {
    readonly page: Page;

    // ===== LOCATORS =====
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly requiredErrorMessages: Locator;
    readonly invalidCredentialsError: Locator;
    readonly listItemButton: Locator;
    readonly logoutButton: Locator;
    readonly resetPasswordButton: Locator;
    readonly resetPasswordEmailInput: Locator;
    readonly resetPasswordSuccessMessage: Locator;
    readonly errorResetPasswordMessage: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.getByText('Forgot your password?');
        this.requiredErrorMessages = page.getByText('Required');
        this.invalidCredentialsError = page.getByText('Invalid credentials');
        this.listItemButton = page.getByRole('listitem').filter({ hasText: 'Wesley Souza' }).locator('i')
        this.logoutButton = page.getByRole('menuitem', { name: 'Logout' });
        this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
        this.resetPasswordEmailInput = page.getByPlaceholder('Username');
        this.resetPasswordSuccessMessage = page.getByRole('heading', { name: 'Reset Password link sent' });
        this.errorResetPasswordMessage = page.getByText('Email not found');
    }

    // ===== ACTIONS =====
    async goto() {
        await this.page.goto(`${constant.BASE_URL}${constant.LOGIN_PATH}`);
    }

    async fillUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async fillPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(username: string, password: string) {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLogin();
    }
    async clickListItemButton() {
        await this.listItemButton.click();
    }
    // ===== LOGOUT =====
    async clickLogout() {
        await this.logoutButton.click();
    }
//===== RESET PASSWORD =====
    async clickResetPassword(REGISTERED_EMAIL: string) {
        await this.resetPasswordButton.click();
        await this.resetPasswordEmailInput.fill(REGISTERED_EMAIL);
    }
    // async isResetSuccessMessageVisible() {
    //  return await this.resetPasswordSuccessMessage.isVisible();

    // }
   
    // ===== ASSERT HELPERS =====
    getRequiredError(index: number): Locator {
        return this.requiredErrorMessages.nth(index);
    }
    
}