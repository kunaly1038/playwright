import { LoginPageConstants } from '../constants/loginPageConstants';
import { test, expect } from '../fixtures/testfixtures';
import Logger from '../utils/logger';

test('User can login successfully', async ({ loginPage, page }) => {
  Logger.info("Open URL");
  await loginPage.open();
  await loginPage.login(LoginPageConstants.username, LoginPageConstants.password);

  await expect(page).toHaveURL(/dashboard/);
});
