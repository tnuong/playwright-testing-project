import { test, expect } from '@playwright/test';
import { initPage, page, closePage } from '../setup';
import { PIMPage } from '../pages/PimPage';
import { LeftMenu } from '../pages/LeftMenu';
import { AuthHelper } from '../helpers/AuthHelper';

test.beforeAll(async () => {
    await initPage();
    await AuthHelper.loginAsAdmin(); // ✅ gọn, tái sử dụng được
    pimPage = new PIMPage(page);
});
