import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { LeavePage} from '../pages/LeavePage';
import { LeftMenu } from '../pages/LeftMenu';
import { AuthHelper } from '../helpers/AuthHelper';
import { constant } from '../utils/constants';

import { printLog } from '../utils/logger';
let leavePage: LeavePage;
let leftMenu: LeftMenu;
test.describe('Leave', () => {

    test.beforeEach(async ({}, testInfo) => {
        printLog(`START TEST: ${testInfo.title}`);
    });

    test.afterEach(async ({}, testInfo) => {
        printLog(`END TEST: ${testInfo.title} - ${testInfo.status}`);
    });

    test.beforeAll(async () => {
        await initPage();
        await AuthHelper.loginAsAdmin();
        leavePage = new LeavePage(page);
        leftMenu = new LeftMenu(page);
    });

    test.afterAll(async () => {
        await closePage();
    });

    // TC-01: Apply for leave with valid date range
    // TC-LV-01 - Smoke - High - Positive - Mandatory
test('TC-LV-01: Apply for leave with valid date range @smoke @high @mandatory', async () => {
await test.step('Step 1: Navigate to Leave page', async () => {
    await leftMenu.leaveMenuItem.click();
    await expect(page).toHaveURL(/leave/);
});

await test.step('Step 2: Click Apply tab', async () => {
    await leavePage.applyTab.click();
    await expect(page).toHaveURL(/applyLeave/);
});

    await test.step('Step 3: Select Leave Type from dropdown', async () => {
        await leavePage.selectDropdownOption('CAN - Bereavement');
    });

 await test.step('Step 4: Enter valid From Date', async () => {
    await leavePage.fillFromDate('2026-10-07'); // yyyy-dd-mm = 10 tháng 7 2026
    await page.keyboard.press('Tab');
});

await test.step('Step 5: Enter valid To Date', async () => {
    await leavePage.fillToDate('2026-11-07'); // yyyy-dd-mm = 11 tháng 7 2026
    await page.keyboard.press('Tab');
});

    await test.step('Step 6: Click Apply button', async () => {
        await leavePage.clickApply();
    });


await test.step('Step 8: Verify leave status is Pending on same page', async () => {
    await expect(leavePage.leaveStatusPending).toBeVisible();
});
});
// TC-LV-02: Apply for leave with end date before start date
// TC-LV-02 - Regression - High - Negative - Mandatory
test('TC-LV-02: Apply for leave with end date before start date @regression @high @mandatory', async () => {
await test.step('Step 1: Navigate to Leave page', async () => {
    await leftMenu.leaveMenuItem.click();
    await expect(page).toHaveURL(/leave/);
});

await test.step('Step 2: Click Apply tab', async () => {
    await leavePage.applyTab.click();
    await expect(page).toHaveURL(/applyLeave/);
});

    await test.step('Step 2: Select Leave Type from dropdown', async () => {
        await leavePage.selectDropdownOption('CAN - Bereavement');
    });

    // await test.step('Step 3: Enter From Date', async () => {
    //     await leavePage.fillFromDate('2026-11-07'); // 11/07/2026
    //     await page.keyboard.press('Enter');
    // });

    // await test.step('Step 4: Enter To Date before From Date', async () => {
    //     await leavePage.fillToDate('2026-10-07'); // 10/07/2026 → trước From Date
    //     await page.keyboard.press('Enter');
    // });
    await test.step('Step 4: Enter valid From Date', async () => {
    await leavePage.fillFromDate('2026-11-07'); // yyyy-dd-mm = 10 tháng 7 2026
    await page.keyboard.press('Tab');
});

await test.step('Step 5: Enter valid To Date', async () => {
    await leavePage.fillToDate('2026-10-07'); // yyyy-dd-mm = 11 tháng 7 2026
    await page.keyboard.press('Tab');
});

    await test.step('Step 5: Click Apply button', async () => {
        await leavePage.clickApply();
    });

    await test.step('Step 6: Verify validation error is shown', async () => {
        await expect(leavePage.validationError).toBeVisible();
    });

    await test.step('Step 7: Verify leave request is not submitted', async () => {
        await expect(leavePage.messageApplySuccess).not.toBeVisible();
    });
});
// TC--03:Apply for leave exceeding available balance
// TC-LV-03 - Regression - High - Boundary (BVA) - Bonus
test('TC-LV-03: Apply for leave exceeding available balance @regression @high @bonus', async () => {

    await test.step('Step 1: Navigate to Leave page', async () => {
        await leftMenu.leaveMenuItem.click();
        await expect(page).toHaveURL(/leave/);
    });

    await test.step('Step 2: Click Apply tab', async () => {
        await leavePage.applyTab.click();
        await expect(page).toHaveURL(/applyLeave/);
    });

    await test.step('Step 3: Select Leave Type from dropdown', async () => {
        await leavePage.selectDropdownOption('CAN - Bereavement');
    });

    await test.step('Step 4: Enter From Date', async () => {
        await leavePage.fillFromDate('2026-01-07'); // 01/07/2026
        await page.keyboard.press('Tab');
    });

    await test.step('Step 5: Enter To Date exceeding balance (30 days)', async () => {
        await leavePage.fillToDate('2026-30-10'); // 30/07/2026 → 30 ngày
        await page.keyboard.press('Tab');
    });
 await test.step('Step 6: Verify warning or error message is shown', async () => {
        await expect(leavePage.exceededBalanceError).toBeVisible();
    });
    await test.step('Step 7: Click Apply button', async () => {
        await leavePage.clickApply();
    });

   

    await test.step('Step 8: Verify leave request is not submitted', async () => {
        await expect(leavePage.failedToSubmit).toBeVisible();
    });
});
// Admin approves a pending leave request
test('TC-LV-04: Admin approves a pending leave request @smoke @high @mandatory', async () => {
await test.step('Step 1: Navigate to Leave page', async () => {
    await leftMenu.leaveMenuItem.click();
    await expect(page).toHaveURL(/leave/);
});

await test.step('Step 2: Click Apply tab', async () => {
    await leavePage.applyTab.click();
    await expect(page).toHaveURL(/applyLeave/);
});

    await test.step('Step 3: Select Leave Type from dropdown', async () => {
        await leavePage.selectDropdownOption('CAN - Bereavement');
    });

 await test.step('Step 4: Enter valid From Date', async () => {
    await leavePage.fillFromDate('2026-10-07'); // yyyy-dd-mm = 10 tháng 7 2026
    await page.keyboard.press('Tab');
});

await test.step('Step 5: Enter valid To Date', async () => {
    await leavePage.fillToDate('2026-11-07'); // yyyy-dd-mm = 11 tháng 7 2026
    await page.keyboard.press('Tab');
});

    await test.step('Step 6: Click Apply button', async () => {
        await leavePage.clickApply();
    });

//     await test.step('Step 7: Verify success message', async () => {
//     await expect(leavePage.messageApplySuccess).toBeVisible();
// });

await test.step('Step 8: Verify leave status is Pending on same page', async () => {
    await expect(leavePage.leaveStatusPending).toBeVisible();
});
await test.step('Step 6: Click Apply button', async () => {
        await leavePage.clickleaveList();
    });

});
//
test('TC-LV-05: Admin approves a pending leave request @smoke @high @mandatory', async () => {

    const leaveType = 'CAN - Bereavement';

   await test.step('Step 1: Navigate to Leave page', async () => {
    await leftMenu.leaveMenuItem.click();
    await expect(page).toHaveURL(/leave/);
});

await test.step('Step 2: Click Apply tab', async () => {
    await leavePage.applyTab.click();
    await expect(page).toHaveURL(/applyLeave/);
});

    await test.step('Step 3: Select Leave Type from dropdown', async () => {
        await leavePage.selectDropdownOption('CAN - Bereavement');
    });

    await test.step('Step 4: Fill From Date', async () => {
        await leavePage.fillFromDate('2026-10-07');
    });

    await test.step('Step 5: Fill To Date', async () => {
        await leavePage.fillToDate('2026-11-07');
    });

    await test.step('Step 6: Apply Leave', async () => {
        await leavePage.clickApply();
    });

    await test.step('Step 8: Verify leave status is Pending on same page', async () => {
    await expect(leavePage.leaveStatusPending).toBeVisible();
});
await test.step('Step 6: Click Apply button', async () => {
        await leavePage.clickleaveList();
    });

    await test.step('Step 9: Approve Pending Request', async () => {
        await leavePage.approveLeaveRequest(
            leaveType
        );
    });

    await test.step('Step 10: Verify Approved', async () => {
        await expect(
            page.getByText('Approved')
        ).toBeVisible();
    });

});
});