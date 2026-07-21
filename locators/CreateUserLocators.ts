import { Locator } from '@playwright/test';
import BaseLocators from './baseLocators';

export default class CreateUserLocators extends BaseLocators {

  /**
   * @description
   * @param add user 
   * @returns 
   */
  addUserButton(): Locator {
    return this.page.getByText(' Add ');
  }

  /**
   * @description click the user role ropdown
   * @returns 
   */
  clickUserRoleDropdown(): Locator {
    return this.page.locator('(//*[@class="oxd-select-text-input"])[1]');
  }

  /**
   * @description select the user role from the dropdown
   * @param role 
   * @returns 
   */
  selectUserRole(role: string): Locator {
    return this.page.locator(`//*[@role="option"]//*[text()="${role}"]`);
  }

  
  /**
   * @description select the user role from the dropdown
   * @param role 
   * @returns 
   */
  enterEmployeeName(): Locator {
  return this.page.locator(`//*[text()="Employee Name"]/parent::div/parent::div//input`);
  }

  selectEmployeeName(employeeName: string): Locator {
    return this.page.getByText(employeeName);
  }

  /**
   * @description click on status
   * @returns 
   */
  clickStatusDropDown(): Locator {
    return this.page.locator('(//*[@class="oxd-select-text-input"])[2]');
  }

  /**
   * @description select status
   * @param role 
   * @returns 
   */
  selectStatusDropdown(role: string): Locator {
    return this.page.locator(`//*[@role="option"]//*[text()="${role}"]`);
  }

  /**
   * @description enter username
   * @returns 
   */
  enterUsername(): Locator {
  return this.page.locator(`//*[text()="Username"]/parent::div/parent::div//input`);
  }

  /**
   * @description enter username
   * @returns 
   */
  enterPassword(): Locator {
  return this.page.locator(`//*[text()="Password"]/parent::div/parent::div//input`);
  }

  /**
   * @description enter username
   * @returns 
   */
  enterConfirmPassword(): Locator {
  return this.page.locator(`//*[text()="Confirm Password"]/parent::div/parent::div//input`);
  }

  clickSaveButton(): Locator {
    return this.page.getByText(' Save ');
  }

  verifyToastSucessMessage(): Locator {
    return this.page.locator('//*[@class="oxd-toast oxd-toast--success oxd-toast-container--toast"]//*[text()="Successfully Saved"]');
  }

}
