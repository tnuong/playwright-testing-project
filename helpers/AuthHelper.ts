import { page } from '../setup';
import { LoginPage } from '../pages/LoginPage';
import { constant} from '../utils/constants'; // ✅ sửa tên import

export class AuthHelper {

    static async loginAsAdmin(): Promise<void> {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(constant.VALID_USERNAME, constant.VALID_PASSWORD);
    }

    static async logout(): Promise<void> {
        const loginPage = new LoginPage(page);
        await loginPage.clickListItemButton();
        await loginPage.clickLogout();
    }
}