import { Page, Locator } from '@playwright/test';

export class LeavePage {
    readonly page: Page;
    readonly leaveTypeDropdown: Locator;
    readonly fromDateInput: Locator;
    readonly toDateInput: Locator;
    readonly applyButton: Locator;
    readonly messageApplySuccess: Locator;
    readonly leaveStatusPending: Locator;
    readonly validationError: Locator;

    // Top tab menu
    readonly applyTab: Locator;
    readonly myLeaveTab: Locator;
    readonly leaveListTab: Locator;
   
    readonly exceededBalanceError: Locator;
    readonly failedToSubmit: Locator;
   
    
    

    constructor(page: Page) {
        this.page = page;
        this.leaveTypeDropdown = page.locator('.oxd-select-text-input').first();
        this.fromDateInput = page.locator('.oxd-date-input input').first();
        this.toDateInput = page.locator('.oxd-date-input input').nth(1);
        this.applyButton = page.getByRole('button', { name: 'Apply' });
        this.messageApplySuccess = page.getByText('Successfully Saved');
        this.leaveStatusPending = page.getByText('Pending Approval');
        this.validationError = page.getByText('To date should be after from date');
        this.exceededBalanceError=page.getByText('Balance not sufficient')
        this.failedToSubmit = page.getByText('Failed to Submit');
        


        // Top tabs
        this.applyTab = page.locator('.oxd-topbar-body-nav-tab-item').filter({ hasText: 'Apply' });
        this.myLeaveTab = page.locator('.oxd-topbar-body-nav-tab-item').filter({ hasText: 'My Leave' });
        this.leaveListTab = page.locator('.oxd-topbar-body-nav-tab-item').filter({ hasText: 'Leave List' });
       
    }

    async selectDropdownOption(option: string) {
        await this.leaveTypeDropdown.click();
        await this.page.locator('.oxd-select-option span')
            .filter({ hasText: option })
            .click();
    }

    async fillFromDate(date: string) {
        await this.fromDateInput.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');
        await this.fromDateInput.fill(date);
        await this.page.keyboard.press('Enter');
    }

    async fillToDate(date: string) {
        await this.toDateInput.click();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');
        await this.toDateInput.fill(date);
        await this.page.keyboard.press('Enter');
    }

    async clickApply() {
        await this.applyButton.click();
    }
    async clickleaveList() {
        await this.leaveListTab.click();
    }

    async getSuccessMessage(): Promise<string> {
        return await this.messageApplySuccess.textContent() || '';
    }

    async getLeaveStatus(): Promise<string> {
        return await this.leaveStatusPending.textContent() || '';
    }

    async getValidationError(): Promise<string> {
        return await this.validationError.textContent() || '';
    
    }
    //
    getLeaveRowByTypeAndStatus(
    leaveType: string,
    status: string
): Locator {
    return this.page.locator(
        `//div[@role='row'][contains(.,'${leaveType}') and contains(.,'${status}')]`
    ).first();
}

async approveLeaveRequest(
    leaveType: string
): Promise<void> {
    const row = this.getLeaveRowByTypeAndStatus(
        leaveType,
        'Pending'
    );

    await row.locator(
        ".//button[normalize-space()='Approve']"
    ).click();
}
    
}