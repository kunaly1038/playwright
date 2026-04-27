import { Locator } from '@playwright/test';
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

  panelListText():  Locator{
    return this.page.locator('//*[@class="oxd-text oxd-text--span oxd-main-menu-item--name"]')
  }

  /**
   * 
   * @returns 
   */
  userProfileIcon(): Locator{
    return this.page.locator('//*[@class="oxd-icon bi-caret-down-fill oxd-userdropdown-icon"]')

  }

  /**
   * 
   * @returns 
   */
  LogOutButton(): Locator{
    return this.page.locator('//*[text()="Logout"]')
  }

  /**
   * 
   * @returns 
   */
  loginPanel(): Locator{
    return this.page.locator('//*[@class="oxd-text oxd-text--h5 orangehrm-login-title"]');
  }

  /**
   * 
   * @param menuName Enter the Menu name
   * @returns 
   */
  clickSideMenu(menuName: string): Locator{{
    return this.page.locator(`//*[contains(@class,"oxd-main-menu-item")]//*[text()="${menuName}"]`);
  }}

  /**
   * 
   * @param name 
   * @returns 
   */
  enterUserNameSearch(): Locator{
    return this.page.locator('//*[text()="Username"]/parent::div/parent::div//*[@class="oxd-input oxd-input--active"]');
  }

  /**
   * 
   * @returns 
   */
  userRoleDropdown(): Locator{
    return this.page.locator('//*[text()="User Role"]/parent::div/parent::div//*[@class="oxd-icon bi-caret-down-fill oxd-select-text--arrow"]');
  }

  /**
   * 
   * @param role 
   * @returns 
   */
  selectUserRole(role: string): Locator{
    return this.page.locator(`//*[@role="listbox"]//*[text()="${role}"]`);
  }
  
  /**
   * 
   * @returns 
   */
  enterEmployeeNameSearch(): Locator{
    return this.page.locator('//input[@placeholder="Type for hints..."]');
  }

  /**
   * 
   */
  clickUserStatus(): Locator{
    return this.page.locator(`//*[text()="Status"]/parent::div/parent::div//*[@class="oxd-icon bi-caret-down-fill oxd-select-text--arrow"]`);
  }

  /**
   * 
   * @param status 
   * @returns 
   */
  selectUserStatus(status: string): Locator{
    return this.page.locator(`//*[@role="listbox"]//*[text()="${status}"]`);
  }

  /**
   * 
   * @returns 
   */
  clickSearchButton(): Locator{
    return this.page.locator('//*[@class="oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space"]');
  }

  /**
   * 
   * @param userName 
   * @returns 
   */
  getUserSearchResult(): Locator{
    return this.page.locator(`(//*[@class="oxd-table-body"]//*[@class="oxd-table-row oxd-table-row--with-border"]/div)[2]`);
  }






}
