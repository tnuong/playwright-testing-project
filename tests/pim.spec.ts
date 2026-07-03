import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { PIMPage } from '../pages/PimPage';
import { LeftMenu } from '../pages/LeftMenu';
import { AuthHelper } from '../helpers/AuthHelper';

let pimPage: PIMPage;       // ← khai báo biến ở đây
let leftMenu: LeftMenu;

test.describe('PIM - Personal Information Management', () => {

    test.beforeAll(async () => {
        await initPage();
        await AuthHelper.loginAsAdmin();
        pimPage = new PIMPage(page);
        leftMenu = new LeftMenu(page);
    });

    test.afterAll(async () => {
        await closePage();
    });

    // TC-01
    test('TC-01: Add a new employee with all required fields @smoke ', async () => {
        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Click on "Add Employee" button', async () => {
            await pimPage.clickAddEmployee();
        }); 
        await test.step('Step 3: Fill in the required fields', async () => {
            await pimPage.fillFirstName('John');// tạo ham random 
            await pimPage.fillLastName('Doe');// 
        });
        await test.step('Step 4: Click on "Save" button', async () => {
            await pimPage.clickSave();
        }); 
        await test.step('Step 5: Verify success message is displayed', async () => {
            await expect(pimPage.messageSuccess).toBeVisible();
        });
});
});