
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

constructor(page: Page) {
    this.page = page;
    this.addEmployeeButton = page.getByRole('listitem').filter({ hasText: 'Add Employee' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });    
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.messageSuccess = page.getByText('Successfully Saved');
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

}