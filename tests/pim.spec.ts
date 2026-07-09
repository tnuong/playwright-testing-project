import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { PIMPage } from '../pages/PimPage';
import { LeftMenu } from '../pages/LeftMenu';
import { AuthHelper } from '../helpers/AuthHelper';
import { constant } from '../utils/constants';
import { printLog } from '../utils/logger';

let pimPage: PIMPage;
let leftMenu: LeftMenu;

// ===== Test data & config dùng chung, tránh hard code rải rác =====
const JOB_TITLE_TO_ASSIGN = 'Account Assistant'; // đổi 1 chỗ này nếu cần chức danh khác
const DEFAULT_LAST_NAME = 'Auto';

/**

 * khi chạy test nhiều lần / chạy song song.
 */
function generateEmployeeName(prefix = 'Test') {
    const firstName = `${prefix}${Date.now()}`;
    const lastName = DEFAULT_LAST_NAME;
    const fullName = `${firstName} ${lastName}`;
    return { firstName, lastName, fullName };
}

/**
 
 * Dùng chung cho các test case cần có sẵn 1 nhân viên trước khi thao tác tiếp
 * (search, edit, delete...), thay vì copy-paste 4-5 bước giống nhau.
 */
async function addNewEmployee(firstName: string, lastName: string) {
    await pimPage.clickAddEmployee();
    await pimPage.fillFirstName(firstName);
    await pimPage.fillLastName(lastName);
    await pimPage.clickSave();
    await expect(pimPage.messageSuccess).toBeVisible();
}

test.describe('PIM - Personal Information Management', () => {

    test.beforeEach(async ({}, testInfo) => {
        printLog(`START TEST: ${testInfo.title}`);
    });

    test.afterEach(async ({}, testInfo) => {
        printLog(`END TEST: ${testInfo.title} - ${testInfo.status}`);
    });

    test.beforeAll(async () => {
        await initPage();
        await AuthHelper.loginAsAdmin();
        pimPage = new PIMPage(page);
        leftMenu = new LeftMenu(page);
    });

    test.afterAll(async () => {
        await closePage();
    });

    // TC-01: cố ý dùng dữ liệu cố định vì đây là case kiểm tra luồng "happy path" cơ bản
    test('TC-01: Add a new employee with all required fields @high @positive @mandatory @smoke', async () => {
        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Add employee', async () => {
            await addNewEmployee('John', 'Doe');
        });

        await test.step('Step 3: Verify success message is displayed', async () => {
            await expect(pimPage.messageSuccess).toBeVisible();
        });
    });

    // TC-02: Add employee without first name 
    test('TC-02: Add a new employee without first name @high @negative @mandatory @regression', async () => {
        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Click on "Add Employee" button', async () => {
            await pimPage.clickAddEmployee();
        });

        await test.step('Step 3: Fill in the required fields', async () => {
            await pimPage.fillFirstName('');
            await pimPage.fillLastName(DEFAULT_LAST_NAME);
        });

        await test.step('Step 4: Click on "Save" button', async () => {
            await pimPage.clickSave();
        });

        await test.step('Step 5: Verify error message is displayed for first name', async () => {
            await expect(pimPage.messageError).toBeVisible();
        });
    });

    // TC-03: Search for an employee by exact name
    test('TC-03: Search for an employee by exact name @ high @positive @mandatory @regression', async () => {
        const { firstName, lastName, fullName } = generateEmployeeName();

        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2-5: Add employee', async () => {
            await addNewEmployee(firstName, lastName);
        });

        await test.step('Step 6: Open Employee List', async () => {
            await pimPage.clickEmployeeList();
        });

        await test.step('Step 7: Search by exact employee name', async () => {
            await pimPage.fillEmployeeName(fullName);
            await pimPage.clickSearchButton();
        });

        await test.step('Step 8: Verify employee appears in search results', async () => {
            await expect(page.getByText(fullName)).toBeVisible();
        });
    });

    // TC-04: Search for an employee by partial name
    test('TC-04: Search for an employee by partial name @medium @functional @bonus @regression', async () => {
        const { firstName, lastName, fullName } = generateEmployeeName();
        const partialName = firstName.substring(0, 4);

        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2-5: Add employee', async () => {
            await addNewEmployee(firstName, lastName);
        });

        await test.step('Step 6: Open Employee List', async () => {
            await pimPage.clickEmployeeList();
        });

        await test.step('Step 7: Search by partial employee name', async () => {
            await pimPage.fillEmployeeName(partialName);
            await pimPage.clickSearchButton();
        });

        await test.step('Step 8: Verify employee appears in search results', async () => {
            await expect(page.getByText(fullName)).toBeVisible();
        });
    });

    // TC-05: Search employee with non-existent name
    test('TC-05: Search employee with non-existent name @medium @negative @bonus @regression', async () => {
        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Open Employee List', async () => {
            await pimPage.clickEmployeeList();
        });

        await test.step('Step 3: Search by non-existent employee name', async () => {
            await pimPage.fillEmployeeName('NonExistentEmployee');
            await pimPage.clickSearchButton();
        });

        await test.step('Step 4: Verify no results found', async () => {
            await expect(pimPage.noRecordsFoundMessage).toBeVisible();
        });
    });

    // TC-PIM-06: Edit employee job title and save
    test('TC-PIM-06: Edit employee job title and save @high @positive @mandatory @regression', async () => {
        const { firstName, lastName, fullName } = generateEmployeeName();

        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2-5: Add employee', async () => {
            await addNewEmployee(firstName, lastName);
        });

        await test.step('Step 6: Click on job title tab', async () => {
            await pimPage.clickJobButton();
        });

        await test.step('Step 7: Select new job title from dropdown', async () => {
            await pimPage.selectJobTitle(JOB_TITLE_TO_ASSIGN);
        });

        await test.step('Step 8: Click Save button', async () => {
            await pimPage.clickSaveButtonJob();
        });

        await test.step('Step 9: Verify success message after editing', async () => {
            await expect(pimPage.messageSuccessUpdate).toBeVisible();
        });

        await test.step('Step 10: Navigate back to Employee List', async () => {
            await pimPage.clickEmployeeList();
            await expect(page).toHaveURL(/viewEmployeeList/);
        });

        await test.step('Step 11: Search by employee name', async () => {
            await pimPage.fillEmployeeName(fullName);
            await pimPage.clickSearchButton();
        });

        await test.step('Step 12: Verify updated job title is reflected in employee list', async () => {
            const employeeRow = page.locator('.oxd-table-row').filter({ hasText: fullName });
            await expect(employeeRow).toContainText(JOB_TITLE_TO_ASSIGN);
        });
    });

    // TC-PIM-07: Delete an employee
    test('TC-PIM-07: Delete an employee  @high @functional @regression @mandatory', async () => {
        const { firstName, lastName, fullName } = generateEmployeeName();

        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Add a new employee to delete', async () => {
            await addNewEmployee(firstName, lastName);
        });

        await test.step('Step 3: Navigate to Employee List', async () => {
            await pimPage.clickEmployeeList();
        });

        await test.step('Step 4: Search employee by name', async () => {
            await pimPage.fillEmployeeName(fullName);
            await pimPage.clickSearchButton();
        });

       await test.step('Step 5: Verify employee appears in list', async () => {
            await expect(pimPage.getEmployeeByName(fullName)).toBeVisible();
        });

        await test.step('Step 6: Click delete button on employee row', async () => {
            await pimPage.clickDeleteButton();
        });

         await test.step('Step 7: Verify confirmation dialog appears', async () => {
            await expect(pimPage.confirmDeleteDialog).toBeVisible();
            await expect(pimPage.confirmDeleteDialogTitle).toBeVisible();
        });

         await test.step('Step 8: Click Confirm delete button', async () => {
            await pimPage.clickConfirmDelete();
        });

        await test.step('Step 9: Verify success message after deletion', async () => {
            await expect(pimPage.messageSuccessDelete).toBeVisible();
        });

        await test.step('Step 10: Search employee again to verify removed from list', async () => {
            await pimPage.fillEmployeeName(fullName);
            await pimPage.clickSearchButton();
        });

        await test.step('Step 11: Verify "No Records Found" is shown', async () => {
            await expect(pimPage.noRecordsFoundMessage).toBeVisible();
        });
    });
    //TC-PIM-08: Upload profile photo (valid JPG, under 1 MB)
    test('TC-PIM-08: Upload profile photo (valid JPG, under 1 MB) @medium @positive @bonus @regression', async () => {
        const { firstName, lastName, fullName } = generateEmployeeName();
        await test.step('Step 1: Navigate to PIM page', async () => {
            await leftMenu.pimMenuItem.click();
            await expect(page).toHaveURL(/pim/);
        });

        await test.step('Step 2: Add a new employee ', async () => {
            await addNewEmployee(firstName, lastName);
        });
        await test.step('Step 3: Click on profile photo to upload', async () => {
            await pimPage.clickAddUploadButton();
        });
        
        await test.step('Step 4: Upload a valid JPG file under 1 MB', async () => {
            await pimPage.uploadFile(constant.IMAGE_PATH);
            
        });
            await test.step('Step 5: Click Save button', async () => {
            await pimPage.clickSave();
        });
        await test.step('Step 6: Verify success message after uploading photo', async () => {
            await expect(pimPage.messageSuccessUpdate).toBeVisible();
        });
        await test.step('Step 7: Verify the uploaded profile photo is displayed', async () => {
            await expect(pimPage.imageProfile).toBeVisible();
            await expect(pimPage.imageProfile)
                   .toHaveAttribute('src', /viewPhoto/);
});
});
//TC-PIM-09: Upload unsupported file type as profile photo
test('TC-PIM-09: Upload unsupported file type as profile photo  @medium @negative @bonus @regression ', async () => {
    const { firstName, lastName } = generateEmployeeName();
    await test.step('Step 1: Navigate to PIM page', async () => {
        await leftMenu.pimMenuItem.click();
        await expect(page).toHaveURL(/pim/);
    });

    await test.step('Step 2: Add a new employee', async () => {
        await addNewEmployee(firstName, lastName);
    });

    await test.step('Step 3: Click upload photo button', async () => {
        await pimPage.clickAddUploadButton();
    });

    await test.step('Step 4: Upload unsupported file type', async () => {
        await pimPage.uploadFile(constant.INVALID_IMAGE_PATH); // sample.pdf hoặc sample.txt
    });
  await test.step('Step 5: Click Save button', async () => {
            await pimPage.clickSave();
        });
    await test.step('Step 6: Verify validation error is displayed', async () => {
        await expect(pimPage.messageFileTypeNotAllowed).toBeVisible();
    });
});
// TC-PIM-10: Add emergency contact for employee
test('TC-PIM-10: Add emergency contact for employee  @medium @positive @bonus @regression ', async () => {
    const { firstName, lastName } = generateEmployeeName();
    await test.step('Step 1: Navigate to PIM page', async () => {
        await leftMenu.pimMenuItem.click();
        await expect(page).toHaveURL(/pim/);
    });

    await test.step('Step 2: Add a new employee', async () => {
        await addNewEmployee(firstName, lastName);
    });
    await test.step('Step 3: Click on employee to view details', async () => {
        await pimPage.clickEmergencyContactsTab();
    });
    await test.step('Step 4: Click on "Add Emergency Contact" button', async () => {
        await pimPage.clickAddEmergencyContactButton();
    });
       await test.step('Step 5: Fill in emergency contact details', async () => {
            await pimPage.fillEmergencyContactName(constant.EMERGENCY_CONTACT.NAME);
            await pimPage.fillEmergencyContactRelationship(constant.EMERGENCY_CONTACT.RELATIONSHIP);
            await pimPage.fillEmergencyContactHomeTelephone(constant.EMERGENCY_CONTACT.HOME_TELEPHONE);
            await pimPage.fillEmergencyContactMobile(constant.EMERGENCY_CONTACT.MOBILE);
            await pimPage.fillEmergencyContactWorkTelephone(constant.EMERGENCY_CONTACT.WORK_TELEPHONE);
        });
    await test.step('Step 6: Click on "Save" button', async () => {
        await pimPage.clickEmergencyContactSaveButton();
    });
    await test.step('Step 7: Verify success message is displayed', async () => {
        await expect(pimPage.messageSuccess).toBeVisible();
    });
});
});
