import { LoginPageConstants } from '../../constants/loginPageConstants';
import { test, expect } from '../../fixtures/testfixtures';
import UserPage from '../../pages/userPage';
import Logger from '../../utils/logger';


test.beforeEach(async ({ loginPage, userPage, page }) => {
  Logger.info("Open URL");
  await loginPage.loginIntoApplication(LoginPageConstants.username, LoginPageConstants.password);
});

test('TES3_Verify user is able to search for the user', async ({ loginPage, userPage, page }) => {
  Logger.info("Logout of the application");
  await userPage.searchUser();
});
