import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { AttendancePage } from '../pages/AttendancePage';
import { LeftMenu } from '../pages/LeftMenu';
import { AuthHelper } from '../helpers/AuthHelper';
import { printLog } from '../utils/logger';

let attendancePage: AttendancePage;
let leftMenu: LeftMenu;

test.describe('Attendance', () => {

    test.beforeEach(async ({}, testInfo) => {
        printLog(`START TEST: ${testInfo.title}`);
    });

    test.afterEach(async ({}, testInfo) => {
        printLog(`END TEST: ${testInfo.title} - ${testInfo.status}`);
    });

    test.beforeAll(async () => {
        await initPage();
        await AuthHelper.loginAsAdmin();

        attendancePage = new AttendancePage(page);
        leftMenu = new LeftMenu(page);
    });

    test.afterAll(async () => {
        await closePage();
    });
// TC-ATT-01 - Smoke - High - Positive - Mandatory
test('TC-ATT-01: Punch in without prior punch out @smoke @high @mandatory', async () => {

    await test.step('Step 1: Navigate to Time page', async () => {
        await leftMenu.attendanceMenuItem.click();
        //await expect(page).toHaveURL(/attendance/);
    });
 await test.step('Step 2: Click attendance', async () => {
        await attendancePage.clickattendanceDropdown();
 });
    await test.step('Step 2: Click Punch In/Out tab', async () => {
        await attendancePage.openPunchInOut();
        await expect(page).toHaveURL(/punchIn/);
    });

    await test.step('Step 3: Verify Punch In button is displayed', async () => {
        await expect(attendancePage.punchInButton).toBeVisible();
    });

    await test.step('Step 4: Click Punch In button', async () => {
        await attendancePage.clickPunchIn();
    });

    await test.step('Step 5: Verify success message is shown', async () => {
        await expect(attendancePage.messageSuccess).toBeVisible();
    });

    // await test.step('Step 6: Verify punch-in timestamp is recorded', async () => {
    //     await expect(attendancePage.punchOutButton).toBeVisible();
    // });
});
});