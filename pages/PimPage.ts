
import { Page, Locator } from '@playwright/test';
import { page } from '../setup';

export class PIMPage {

  readonly page: Page;
   // ===== LOCATORS =====
  readonly addEmployeeButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
readonly saveButton: Locator;
readonly messageSuccess: Locator;
readonly messageError: Locator;
readonly employeeListLink: Locator;
readonly employeeInformationTitle: Locator;
readonly searchButton : Locator;
readonly employeeNameInput: Locator;
readonly noRecordsFoundMessage : Locator;
// edit employee job title
readonly jobTitleInput: Locator;
readonly jobTitleInputField: Locator;
readonly jobButton: Locator;
readonly jobTab : Locator;
readonly saveButtonJob: Locator;
readonly messageSuccessUpdate: Locator;
readonly jobTitleDropdown: Locator;
readonly dropdownOptions: Locator;
readonly deleteButton: Locator;
readonly messageSuccessDelete: Locator;
//add 
readonly imageProfile: Locator 
readonly inputUploadFile: Locator;
readonly messageFileTypeNotAllowed: Locator;
//Emergency Contacts
readonly emergencyContactsTab: Locator;
readonly addEmergencyContactButton: Locator;
readonly emergencyContactNameInput: Locator;
readonly emergencyContactRelationshipInput: Locator;
readonly emergencyContactHomeTelephoneInput: Locator;
readonly emergencyContactMobileInput: Locator;
readonly emergencyContactWorkTelephoneInput: Locator;
readonly emergencyContactSaveButton: Locator;
readonly confirmDeleteButton: Locator;
readonly confirmDeleteDialog: Locator;
readonly confirmDeleteDialogTitle: Locator;



constructor(page: Page) {
    this.page = page;
    this.addEmployeeButton = page.getByRole('listitem').filter({ hasText: 'Add Employee' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });    
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.messageSuccess = page.getByText('Successfully Saved');
    this.messageError = page.getByText('Required');
    this.employeeListLink = page.getByRole('link', { name: 'Employee List' });
    this.employeeInformationTitle = page.getByRole('heading', { name: 'Employee Information' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.noRecordsFoundMessage = page.locator('span:has-text("No Records Found")');
    // edit employee job title
    this.jobTitleInput = page.getByRole('textbox', { name: 'Job Title' });
    this.jobTitleInputField = page.locator('(//*[contains(@class,"oxd-select-text-input")])[1]');
    this.jobButton = page.getByRole('button', { name: 'Job' });
    this.jobTab = page.getByRole('link', { name: 'Job' });
    this.jobTitleDropdown = this.page.locator('.oxd-select-text-input').nth(0);
    this.dropdownOptions = this.page.locator('.oxd-select-option span');
    this.saveButtonJob = page.locator('//button[@type="submit"]');
    this.messageSuccessUpdate = page.getByText('Successfully Updated');
    this.deleteButton = this.page.locator('.bi-trash');
    this.messageSuccessDelete = page.getByText('Successfully Deleted');
    //add
    this.imageProfile = page.locator('img.employee-image').first();
    this.inputUploadFile = page.locator('input[type="file"]');//('.employee-image-action');
    this.messageFileTypeNotAllowed = page.getByText('File type not allowed');
    //Emergency Contacts
    this.emergencyContactsTab = page.getByRole('link', { name: 'Emergency Contacts' });
    this.addEmergencyContactButton = page.getByRole('button', { name: 'Add' }).first();
    this.emergencyContactNameInput = page.locator('//label[normalize-space()="Name"]/following::input[1]');
    this.emergencyContactRelationshipInput = page.locator('//label[normalize-space()="Relationship"]/following::input[1]');
    this.emergencyContactHomeTelephoneInput = page.locator('//label[normalize-space()="Home Telephone"]/following::input[1]');
    this.emergencyContactMobileInput = page.locator('//label[normalize-space()="Mobile"]/following::input[1]');
    this.emergencyContactWorkTelephoneInput = page.locator('//label[normalize-space()="Work Telephone"]/following::input[1]');
    this.emergencyContactSaveButton = page.getByRole('button', { name: 'Save' });
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });
    this.confirmDeleteDialog = page.getByRole('dialog');
    this.confirmDeleteDialogTitle = page.getByText('Are you Sure?');


  }

   
    async clickAddEmployee() {
        await this.addEmployeeButton.click();
    }
    async fillFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }
    async fillLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }
    async clickSave() {
        await this.saveButton.click();
    }   
    async isMessageSuccessVisible() {
        return await this.messageSuccess.isVisible();
    }
    async isMessageErrorVisible() {
        return await this.messageError.isVisible();
    }
    async clickEmployeeList() {
        await this.employeeListLink.click();
    }
    async isEmployeeInformationTitleVisible() {
        return await this.employeeInformationTitle.isVisible();
    }
    async clickSearchButton() {
        await this.searchButton.click();
    }
    async fillEmployeeName(employeeName: string) {
        await this.employeeNameInput.fill(employeeName);
    }
    async isNoRecordsFoundMessageVisible() {
        return await this.noRecordsFoundMessage.isVisible();
    }

   async selectJobTitle(jobTitle: string) {
    await this.jobTitleDropdown.click();

    await this.dropdownOptions
        .filter({ hasText: jobTitle })
        .click();
}
    async clickJobButton() {
        await this.jobTab.click();
    }
    async clickSaveButtonJob() {
        await this.saveButtonJob.click();
    }
     async fillJobTitle(jobTitle: string) {
        await this.jobTitleInput.fill(jobTitle);
    }

     async isMessageSuccessUpdateVisible() {
        return await this.messageSuccessUpdate.isVisible();
    }
  async clickDeleteButton() {
    await this.deleteButton.click();
  }
getEmployeeRow(employeeName: string) {
    return this.page
        .locator('.oxd-table-row')
        .filter({ hasText: employeeName });
}

getDeleteButton(employeeName: string) {
    return this.getEmployeeRow(employeeName)
        .locator('button:has(.bi-trash)');
}
async isMessageSuccessDeleteVisible() {
    return await this.messageSuccessDelete.isVisible();
}
//add
async clickAddUploadButton() {
    await this.imageProfile.click();
}
async uploadFile(filePath: string) {
    await this.inputUploadFile.setInputFiles(filePath);
}
async isMessageFileTypeNotAllowedVisible() {
    return await this.messageFileTypeNotAllowed.isVisible();
}
//Emergency Contacts
async clickEmergencyContactsTab() {
    await this.emergencyContactsTab.click();
}
async clickAddEmergencyContactButton() {
    await this.addEmergencyContactButton.click();
}
async fillEmergencyContactName(name: string) {
    await this.emergencyContactNameInput.fill(name);
}
async fillEmergencyContactRelationship(relationship: string) {
    await this.emergencyContactRelationshipInput.fill(relationship);
}
async fillEmergencyContactHomeTelephone(homeTelephone: string) {
    await this.emergencyContactHomeTelephoneInput.fill(homeTelephone);
}
async fillEmergencyContactMobile(mobile: string) {
    await this.emergencyContactMobileInput.fill(mobile);
}
async fillEmergencyContactWorkTelephone(workTelephone: string) {
    await this.emergencyContactWorkTelephoneInput.fill(workTelephone);
}
async clickEmergencyContactSaveButton() {
    await this.emergencyContactSaveButton.click();
}
getEmployeeByName(name: string): Locator {
    return this.page.locator('.oxd-table-row').filter({ hasText: name });
}

getEmployeeNameText(name: string): Locator {
    return this.page.getByText(name);
}

async clickConfirmDelete(): Promise<void> {
    await this.confirmDeleteButton.click();
}
    getEmergencyContactByName(name: string): Locator {
        return this.page.locator('.oxd-table-row').filter({ hasText: name });
    }
}