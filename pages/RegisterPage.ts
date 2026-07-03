import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;

  // ===== LOCATORS =====
  private txtFirstName: Locator;
  private txtLastName: Locator;
  private txtAddress: Locator;
  private txtEmail: Locator;
  private txtPhone: Locator;
  private ddlLanguages: Locator;
  private ddlSkills: Locator;
  private ddlCountry: Locator;
  private ddlCountryCustom: Locator;
  private txtSearchCountry: Locator;
  private ddlYear: Locator;
  private ddlMonth: Locator;
  private ddlDay: Locator;
  private txtPassword: Locator;
  private txtConfirmPassword: Locator;
  private uploadFile: Locator;
  private btnSubmit: Locator;

  constructor(page: Page) {
    this.page = page;

    this.txtFirstName     = page.locator("//input[@placeholder='First Name']");
    this.txtLastName      = page.locator("//input[@placeholder='Last Name']");
    this.txtAddress       = page.locator("//textarea[@ng-model='Adress']");
    this.txtEmail         = page.locator("//input[@ng-model='EmailAdress']");
    this.txtPhone         = page.locator("//input[@ng-model='Phone']");
    this.ddlLanguages     = page.locator('#msdd');
    this.ddlSkills        = page.locator('#Skills');
    this.ddlCountry       = page.locator('#countries');
    this.ddlCountryCustom = page.locator("//span[@role='combobox']");
    this.txtSearchCountry = page.locator("//input[@type='search']");
    this.ddlYear          = page.locator('#yearbox');
    this.ddlMonth         = page.locator("//select[@placeholder='Month']");
    this.ddlDay           = page.locator('#daybox');
    this.txtPassword      = page.locator('#firstpassword');
    this.txtConfirmPassword = page.locator('#secondpassword');
    this.uploadFile       = page.locator('#imagesrc');
    this.btnSubmit        = page.locator('#submitbtn');
  }

  // ===== DYNAMIC LOCATORS =====
  private rdoGender(genderValue: string): Locator {
    return this.page.locator(`//input[@name='radiooptions' and @value='${genderValue}']`);
  }

  private chkHobby(hobby: string): Locator {
    return this.page.locator(`//input[@type='checkbox' and @value='${hobby}']`);
  }

  private optionLanguage(language: string): Locator {
    return this.page.locator(`//a[text()='${language}']`);
  }

  private optionCountryCustom(country: string): Locator {
    return this.page.locator(`//li[contains(text(),'${country}')]`);
  }

  // ===== ACTIONS =====
  async enterFirstName(value: string): Promise<void> {
    await this.txtFirstName.fill(value);
  }

  async enterLastName(value: string): Promise<void> {
    await this.txtLastName.fill(value);
  }

  async enterAddress(value: string): Promise<void> {
    await this.txtAddress.fill(value);
  }

  async enterEmail(value: string): Promise<void> {
    await this.txtEmail.fill(value);
  }

  async enterPhone(value: string): Promise<void> {
    await this.txtPhone.fill(value);
  }

  async selectGender(gender: string): Promise<void> {
    const genderValue = gender.toLowerCase() === 'female' ? 'FeMale' : 'Male';
    await this.rdoGender(genderValue).click();
  }

  async selectHobby(hobby: string): Promise<void> {
    await this.chkHobby(hobby).click();
  }

 async selectLanguage(language: string): Promise<void> {
  await this.ddlLanguages.click();
  await this.optionLanguage(language).click();
  // Đóng dropdown Languages
  await this.page.locator('body').click();
}

  async selectSkills(skill: string): Promise<void> {
    await this.ddlSkills.selectOption({ label: skill });
  }

  async selectCountry(country: string): Promise<void> {
    await this.ddlCountry.selectOption({ label: country });
  }

  async selectCountryCustom(country: string): Promise<void> {
  // Scroll tới Country trước khi thao tác
  await this.ddlCountryCustom.scrollIntoViewIfNeeded();

  // Mở dropdown Country
  await this.ddlCountryCustom.click({ force: true });

  // Nhập tên country
  await this.txtSearchCountry.fill(country);

  // Chọn country
  await this.optionCountryCustom(country).click();
}

  async selectYear(year: string): Promise<void> {
    await this.ddlYear.selectOption({ label: year });
  }

  async selectMonth(month: string): Promise<void> {
    await this.ddlMonth.selectOption({ label: month });
  }

  async selectDay(day: string): Promise<void> {
    await this.ddlDay.selectOption({ label: day });
  }

  async enterPassword(value: string): Promise<void> {
    await this.txtPassword.fill(value);
  }

  async enterConfirmPassword(value: string): Promise<void> {
    await this.txtConfirmPassword.fill(value);
  }

  async upload(path: string): Promise<void> {
    await this.uploadFile.setInputFiles(path);
  }

  async submit(): Promise<void> {
    await this.btnSubmit.click();
  }
}