import { LoginPageConstants } from '../../constants/loginPageConstants';
import { test, expect } from '../../fixtures/testfixtures';
import Logger from '../../utils/logger';

test('TES1_Verify User is able to login Into application', async ({ loginPage, page }) => {
  Logger.info("Open URL");
  await loginPage.loginIntoApplication(LoginPageConstants.username, LoginPageConstants.password);

  Logger.info("Verifying the panel")
  await loginPage.verifyPanelListText();

});
