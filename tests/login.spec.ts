import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { LoginPage } from '../pages/LoginPage';
import { constant } from '../utils/constants';


let loginPage: LoginPage;

test.describe('Login functionality', () => {

  test.beforeAll(async () => {
    await initPage();
    loginPage = new LoginPage(page);
  });

  test.afterAll(async () => {
    await closePage();
  });

  // TC-001 - Smoke - Critical - Positive path
  test('TC-001: Login with valid credentials @smoke', async () => {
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
  });

  // TC-002 - Regression - Critical - Negative / EP
  test('TC-002: Login with invalid password @regression', async () => {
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
  });
 // TC-AUTH-03 - Regression - High - Negative - Mandatory
  test('TC-003: Login with blank username and password @regression', async () => {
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


// TC-AUTH-04 - Regression - Medium - Boundary - Bonus
   test('TC-004: Login with username only (password blank) @regression', async () => {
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
// TC-AUTH-05 - Sanity - High - Functional - Mandatory
 test('TC-005: Logout from the application ', async () => {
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
    await test.step('Step 7: Click on the list item button', async () => {
      await loginPage.clickListItemButton();
    });
    await test.step('Step 8: Click on the Logout button', async () => {
      await loginPage.clickLogout();
    } );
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
//
//TC-AUTH-06 - Regression - Medium - Functional - Bonus
  test('TC-006: Forgot password with registered email', async () => {
    await test.step('Step 1: Navigate to Login Page', async () => {
        await loginPage.goto();
    });
 await test.step('Step 2: Click on the "Forgot your password?" link', async () => {
        await loginPage.forgotPasswordLink.click();

    });
     await test.step('Step 3: Verify redirect to Forgot Password page', async () => {
        await expect(page).toHaveURL(/requestPasswordResetCode/);
    });
    await test.step('Step 4: Click on the "Reset Password" button', async () => {
        await loginPage.resetPasswordEmailInput.fill(constant.REGISTERED_EMAIL);
        await loginPage.resetPasswordButton.click();
    });
    await test.step('Step 5: Verify success message is displayed', async () => {
        await expect(loginPage.resetPasswordSuccessMessage).toBeVisible();
    
    });

  });
  //TC-AUTH-07 - Regression - Medium - Functional - Bonus
  test('TC-007: Forgot password with unregistered email', async () => {
    await test.step('Step 1: Navigate to Login Page', async () => {
        await loginPage.goto();
    });
 await test.step('Step 2: Click on the "Forgot your password?" link', async () => {
        await loginPage.forgotPasswordLink.click();

    });
     await test.step('Step 3: Verify redirect to Forgot Password page', async () => {
        await expect(page).toHaveURL(/requestPasswordResetCode/);
    });
    await test.step('Step 4: Click on the "Reset Password" button', async () => {
        await loginPage.resetPasswordEmailInput.fill(constant.UNREGISTERED_EMAIL);
        await loginPage.resetPasswordButton.click();
    });
     await test.step('Step 5: Verify error or "email not found" message is shown', async () => {
        await expect(loginPage.errorResetPasswordMessage).toBeVisible();
        
    });

    await test.step('Step 6: Verify user stays on Forgot Password page', async () => {
        await expect(page).toHaveURL(/requestPasswordResetCode/);
    });
    

  });
});