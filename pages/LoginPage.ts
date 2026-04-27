import BasePage from './basePage';
import LoginLocators from '../locators/LoginPageLocators';
import { expect, Page } from '@playwright/test';
import Logger from '../utils/logger';
import ElementActions from '../utils/elementAction';
import { LoginPageConstants } from '../constants/loginPageConstants';

export default class LoginPage extends BasePage {
  private locators: LoginLocators;
  private actions: ElementActions;

  constructor(page: Page) {
    super(page);
    this.locators = new LoginLocators(page);
    this.actions = new ElementActions();
  }

  /**
   * @description open URL
   */
  async open() {
    Logger.info("Redirecting to the URL")
    await this.page.goto('/');
    // await expect(this.page).toHaveURL(/dashboard/);
  }

  /**
   * @description login function 
   * @param username 
   * @param password 
   */
  async login(username: string, password: string) {
    Logger.info("Entering username")
    await this.actions.fill(this.locators.usernameInput(), username)
    // await this.locators.usernameInput().fill(username);

    Logger.info("Entering password")
    await this.actions.fill(this.locators.passwordInput(), password)
    // await this.locators.passwordInput().fill(password);
    // this.page.waitForTimeout(2000);
    
    Logger.info("Click on submit button")
    await this.actions.click(this.locators.loginButton);
    await this.page.waitForTimeout(2000);

    Logger.info("Verifying dashborad is loaded")
    await expect(this.page.url()).toContain('/dashboard');
    await this.page.waitForTimeout(2000);

    // await this.locators.loginButton.click();
  }

  /**
   * @description login into the application
   * @param username 
   * @param password 
   */
  async loginIntoApplication(username: string, password: string){
    await this.open();
    await this.login(username, password);
  }

  /**
   * @description verify the panel items
   */
  async verifyPanelListText(){
    Logger.info('Verifying');
    const values = await this.locators.panelListText().allTextContents();
    let i = 0; 
    // console.log(values);
    // console.log(values.forEach(value => console.log(value)));
    for (const text of values) {
      await expect(`${text}`).toBe(LoginPageConstants.panelList[i]);
      i+= 1;

    }
  }

  /**
   * @description logout of the application
   */
  async logOut(){
    Logger.info('Logout of the application');
    await this.actions.click(this.locators.userProfileIcon());

    Logger.info('click on logout button');
    await this.actions.click(this.locators.LogOutButton());
    await this.page.waitForTimeout(2000);

    await expect(this.locators.loginPanel()).toBeVisible();
  }

  /**
   * 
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
