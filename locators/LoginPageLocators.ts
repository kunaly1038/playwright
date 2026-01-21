import { Locator } from 'playwright';
import BaseLocators from './baseLocators';

export default class LoginLocators extends BaseLocators {

  /**
   * @description
   * @param name 
   * @returns 
   */
  usernameInput(): Locator {
    return this.page.locator(`//*[@name="username"]`);
  }

  /**
   * usernameInput(name: string = 'username'): Locator {
    return this.page.locator(`//*[@name="${name}"]`);
  }
   */

  /**
   * @description
   * @param pass 
   * @returns 
   */
  passwordInput(): Locator{
    return this.page.locator(`//*[@name="password"]`)
  }

  /**
   * @description
   */
  loginButton = this.page.locator('//*[@type="submit"]');

}
