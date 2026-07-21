import { LoginPageConstants } from '../../constants/loginPageConstants';
import { test, expect } from '../../fixtures/testfixtures';
import Logger from '../../utils/logger';

test('TES2_Logout of the application', async ({ loginPage, page }) => {
  Logger.info("Open URL");
  await loginPage.loginIntoApplication(LoginPageConstants.username, LoginPageConstants.password);

  Logger.info("Verifying the panel")
  await loginPage.verifyPanelListText();

  Logger.info("Logout of the application");
  await loginPage.logOut();

});


//