import { test } from '@playwright/test';
import { initPage, closePage } from '../setup';
import { BasePage } from '../pages/BasePage';
import { RegisterPage } from '../pages/RegisterPage';
import { constant } from '../utils/constants';

test('registerNewAccount', async () => {

  const page = await initPage();

  const basePage = new BasePage(page);
  const registerPage = new RegisterPage(page);

  await test.step('STEP 1: Open Automation Demo Site', async () => {
    await basePage.navigateTo(constant.BASE_URL);
  });

  await test.step('STEP 2: Click Skip Sign In button', async () => {
    await basePage.clickButtonByName('Skip Sign In');
  });

  await test.step('STEP 4: Enter First Name', async () => {
    await registerPage.enterFirstName('Nuong');
  });

  await test.step('STEP 5: Enter Last Name', async () => {
    await registerPage.enterLastName('Do');
  });

  await test.step('STEP 6: Enter Address', async () => {
    await registerPage.enterAddress('Da Nang, Viet Nam');
  });

  await test.step('STEP 7: Enter Email', async () => {
    await registerPage.enterEmail('nuong@gmail.com');
  });

  await test.step('STEP 8: Enter Phone', async () => {
    await registerPage.enterPhone('0123456789');
  });

  await test.step('STEP 9: Select Gender', async () => {
    await registerPage.selectGender('Female');
  });

  await test.step('STEP 10: Select Hobbies', async () => {
    await registerPage.selectHobby('Cricket');
    await registerPage.selectHobby('Movies');
  });

  await test.step('STEP 11: Select Language', async () => {
    await registerPage.selectLanguage('Dutch');
  });

  await test.step('STEP 12: Select Skills', async () => {
    await registerPage.selectSkills('Java');
  });

  await test.step('STEP 13: Select Country', async () => {
    await registerPage.selectCountryCustom('India');
  });

  await test.step('STEP 14: Select Date Of Birth', async () => {
    await registerPage.selectYear('1990');
    await registerPage.selectMonth('January');
    await registerPage.selectDay('15');
  });

  await test.step('STEP 15: Enter Password', async () => {
    await registerPage.enterPassword(constant.PASSWORD);
  });

  await test.step('STEP 16: Enter Confirm Password', async () => {
    await registerPage.enterConfirmPassword(constant.PASSWORD );
  });

  await test.step('STEP 17: Upload Image', async () => {
    await registerPage.upload(constant.IMAGE_PATH);
  });

  await test.step('STEP 18: Click Submit button', async () => {
    await registerPage.submit();
  });
  await closePage();
});