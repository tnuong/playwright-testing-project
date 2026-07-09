import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { LoginPage } from '../pages/LoginPage';
import { constant } from '../utils/constants';
import { printLog } from '../utils/logger';

let loginPage: LoginPage;

test.describe('Login functionality', () => {

    test.beforeEach(async ({}, testInfo) => {
    printLog(`START TEST: ${testInfo.title}`);

    await initPage();
    loginPage = new LoginPage(page);
});

test.afterEach(async ({}, testInfo) => {
    printLog(`END TEST: ${testInfo.title} - ${testInfo.status}`);
});

    // TC-001 - Smoke - High - Positive - Mandatory
    test('TC-001: Login with valid credentials @high @positive @mandatory @smoke', async () => {
       printLog('Executing TC-001: Login with valid credentials');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Enter valid username', async () => {
            await loginPage.fillUsername(constant.VALID_USERNAME);
        });

        await test.step('Step 3: Enter valid password', async () => {
            await loginPage.fillPassword(constant.VALID_PASSWORD);
        });

        await test.step('Step 4: Click Login button', async () => {
            await loginPage.clickLogin();
        });

        await test.step('Step 5: Verify redirect to Dashboard page', async () => {
            await expect(page).toHaveURL(/dashboard/);
        });

        await test.step('Step 6: Verify Dashboard is displayed', async () => {
            await expect(page.getByText('Dashboard').first()).toBeVisible();
        });
         await test.step('Step 7: Click user dropdown menu', async () => {
            await loginPage.clickListItemButton();
        });

        await test.step('Step 8: Click Logout button', async () => {
            await loginPage.clickLogout();
        });

    });

    // TC-002 - Regression - High - Negative - Mandatory
    test('TC-002: Login with invalid password  @high  @negative @mandatory @regression', async () => {
      printLog('Executing TC-002: Login with invalid password');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Enter valid username', async () => {
            await loginPage.fillUsername(constant.VALID_USERNAME);
        });

        await test.step('Step 3: Enter invalid password', async () => {
            await loginPage.fillPassword(constant.INVALID_PASSWORD);
        });

        await test.step('Step 4: Click Login button', async () => {
            await loginPage.clickLogin();
        });

        await test.step('Step 5: Verify error message is displayed', async () => {
            await expect(loginPage.invalidCredentialsError).toBeVisible();
        });

        await test.step('Step 6: Verify user stays on Login page', async () => {
            await expect(page).toHaveURL(/login/);
        });
    });

    // TC-003 - Regression - High - Negative - Mandatory
    test('TC-003: Login with blank username and password @high @negative @regression  @mandatory', async () => {
         printLog('Executing TC-003: Login with blank username and password');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Leave username and password fields blank', async () => {
            await loginPage.fillUsername('');
            await loginPage.fillPassword('');
        });

        await test.step('Step 3: Click Login button', async () => {
            await loginPage.clickLogin();
        });

        await test.step('Step 4: Verify "Required" validation appears on username field', async () => {
            await expect(loginPage.getRequiredError(0)).toBeVisible();
        });

        await test.step('Step 5: Verify "Required" validation appears on password field', async () => {
            await expect(loginPage.getRequiredError(1)).toBeVisible();
        });

        await test.step('Step 6: Verify user stays on Login page', async () => {
            await expect(page).toHaveURL(/login/);
        });
    });

    // TC-004 - Regression - Medium - Boundary - Bonus
    test('TC-004: Login with username only (password blank) @medium @boundary @regression @bonus', async () => {
       printLog('Executing TC-004: Login with username only (password blank)');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Enter valid username', async () => {
            await loginPage.fillUsername(constant.VALID_USERNAME);
        });

        await test.step('Step 3: Leave password field blank', async () => {
            await loginPage.fillPassword('');
        });

        await test.step('Step 4: Click Login button', async () => {
            await loginPage.clickLogin();
        });

        await test.step('Step 5: Verify "Required" validation appears on password field', async () => {
            await expect(loginPage.getRequiredError(0)).toBeVisible();
        });

        await test.step('Step 6: Verify user stays on Login page', async () => {
            await expect(page).toHaveURL(/login/);
        });
    });

    // TC-005 - Sanity - High - Functional - Mandatory
    test('TC-005: Logout from the application @sanity @high @functional @mandatory', async () => {
        await test.step('Step 1: Navigate to Login Page', async () => {
            printLog('Executing TC-005: Logout from the application');
            await loginPage.goto();
        });

        await test.step('Step 2: Enter valid username', async () => {
            await loginPage.fillUsername(constant.VALID_USERNAME);
        });

        await test.step('Step 3: Enter valid password', async () => {
            await loginPage.fillPassword(constant.VALID_PASSWORD);
        });

        await test.step('Step 4: Click Login button', async () => {
            await loginPage.clickLogin();
        });

        await test.step('Step 5: Verify redirect to Dashboard page', async () => {
            await expect(page).toHaveURL(/dashboard/);
        });

        await test.step('Step 6: Verify Dashboard is displayed', async () => {
            await expect(page.getByText('Dashboard').first()).toBeVisible();
        });

        await test.step('Step 7: Click user dropdown menu', async () => {
            await loginPage.clickListItemButton();
        });

        await test.step('Step 8: Click Logout button', async () => {
            await loginPage.clickLogout();
        });

        await test.step('Step 9: Verify session ends and Login page is shown', async () => {
            await expect(page).toHaveURL(/login/);
            await expect(loginPage.loginButton).toBeVisible();
        });

        await test.step('Step 10: Click browser back button', async () => {
            await page.goBack();
        });

        await test.step('Step 11: Verify user is not re-authenticated', async () => {
            await expect(page).toHaveURL(/login/);
            await expect(loginPage.usernameInput).toBeVisible();
        });
    });

    // TC-006 - Regression - Medium - Positive - Bonus
    test('TC-006: Forgot password with registered email  @medium @positive @regression @bonus', async () => {
 printLog('Executing TC-006: Forgot password with registered email');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Click "Forgot your password?" link', async () => {
            await loginPage.forgotPasswordLink.click();
        });

        await test.step('Step 3: Verify redirect to Forgot Password page', async () => {
            await expect(page).toHaveURL(/requestPasswordResetCode/);
        });

        await test.step('Step 4: Enter registered username and click Reset Password', async () => {
            await loginPage.clickResetPassword(constant.REGISTERED_EMAIL);
        });

        await test.step('Step 5: Verify success message is displayed', async () => {
            await expect(loginPage.resetPasswordSuccessMessage).toBeVisible();
        });
    });

    // TC-007 - Regression - Medium - Negative - Bonus
    test('TC-007: Forgot password with unregistered email @medium @negative @regression  @bonus', async () => {
       printLog('Executing TC-007: Forgot password with unregistered email');
        await test.step('Step 1: Navigate to Login Page', async () => {
            await loginPage.goto();
        });

        await test.step('Step 2: Click "Forgot your password?" link', async () => {
            await loginPage.forgotPasswordLink.click();
        });

        await test.step('Step 3: Verify redirect to Forgot Password page', async () => {
            await expect(page).toHaveURL(/requestPasswordResetCode/);
        });

        await test.step('Step 4: Enter unregistered username and click Reset Password', async () => {
            await loginPage.clickResetPassword(constant.UNREGISTERED_EMAIL);
        });

        await test.step('Step 5: Verify user stays on Forgot Password page', async () => {
            await expect(page).toHaveURL(/requestPasswordResetCode/);
        });

        await test.step('Step 6: Verify success message shown )', async () => {
            await expect(loginPage.resetPasswordSuccessMessage).toBeVisible();
        });
    });
});