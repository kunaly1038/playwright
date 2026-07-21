import BasePage from './basePage';
import LoginLocators from '../locators/LoginPageLocators';
import CreateUserLocators from '../locators/CreateUserLocators';
import { expect, Page } from '@playwright/test';
import Logger from '../utils/logger';
import ElementActions from '../utils/elementAction';
import { LoginPageConstants } from '../constants/loginPageConstants';

 
export default class UserPage extends BasePage {
  private locators: LoginLocators;
  private createUser: CreateUserLocators;
  private actions: ElementActions;

  constructor(page: Page) {
    super(page);
    this.locators = new LoginLocators(page);
    this.createUser = new CreateUserLocators(page);
    this.actions = new ElementActions();
  }
    
    

  async clickAddUserButton() {
    Logger.info('Click on Admin menu');
    await this.actions.click(this.locators.clickSideMenu('Admin'));

    Logger.info('Click on Add User Button');
    const addUserButton = this.createUser.addUserButton();
    await addUserButton.waitFor({ state: 'visible' });
    await this.actions.click(addUserButton);
  }

  async enterUserDetails() {
    await this.clickAddUserButton();
     await this.page.waitForTimeout(4000);

    Logger.info('Select user role');
    await this.actions.click(this.createUser.clickUserRoleDropdown());
     await this.page.waitForTimeout(4000);

    Logger.info("Select user role as Admin")
    await this.actions.click(this.createUser.selectUserRole(LoginPageConstants.Admin));

    Logger.info('Enter employee name');
    await this.actions.fill(this.createUser.enterEmployeeName(), 'test213119  auto213119');
    await this.actions.click(this.createUser.selectEmployeeName('test213119  auto213119'));
  
    Logger.info('Select status');
    await this.actions.click(this.createUser.clickStatusDropDown());
    await this.actions.click(this.createUser.selectStatusDropdown('Enabled'));

    var Num = 'test' + Math.floor(1000000000 + Math.random() * 9000000000);

    Logger.info('Enter username');
    await this.actions.fill(this.createUser.enterUsername(), 'test' + Num);

    Logger.info('Enter password');
    await this.actions.fill(this.createUser.enterPassword(), 'Test@123'); 
    await this.actions.fill(this.createUser.enterConfirmPassword(), 'Test@123');

    Logger.info('Click on save button');
    await this.actions.click(this.createUser.clickSaveButton());
    const text = await this.actions.getText(this.createUser.verifyToastSucessMessage());
    const expectedText = 'Successfully Saved';
    await expect(text).toBe(expectedText);
  }
    /**
   * @ serarch user function 
   */
  async searchUser(){
    Logger.info('Click on Admin menu');
    await this.actions.click(this.locators.clickSideMenu('Admin'));

    Logger.info('Enter the user name');
    await this.actions.fill(this.locators.enterUserNameSearch(), 'Admin');

    Logger.info('Select user role as ESS');
    await this.actions.click(this.locators.userRoleDropdown());
    await this.actions.click(this.locators.selectUserRole('Admin'));

    // Logger.info('Enter employee name as John Smith');
    // await this.actions.click(this.locators.enterEmployeeNameSearch());
    // await this.actions.fill(this.locators.enterEmployeeNameSearch(), 'John Smith');

    Logger.info('Select user status as Enabled');
    await this.actions.click(this.locators.clickUserStatus());
    await this.actions.click(this.locators.selectUserStatus('Enabled'));

    Logger.info('Click on search button');
    await this.actions.click(this.locators.clickSearchButton());
    await this.page.waitForTimeout(2000);


    Logger.info('Verify the search result');
    const searchResult = await this.actions.getText(this.locators.getUserSearchResult());
    await expect(searchResult).toBe('Admin');

  }
}