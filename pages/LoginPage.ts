import BasePage from './basePage';
import LoginLocators from '../locators/LoginPageLocators';
import { Page } from '@playwright/test';
import Logger from '../utils/logger';
import ElementActions from '../utils/elementAction';

export default class LoginPage extends BasePage {
  private locators: LoginLocators;
  private actions: ElementActions;

  constructor(page: Page) {
    super(page);
    this.locators = new LoginLocators(page);
    this.actions = new ElementActions();
  }

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    Logger.info("Entering username")
    await this.actions.fill(this.locators.usernameInput(), username)
    // await this.locators.usernameInput().fill(username);

    Logger.info("Entering password")
    await this.actions.fill(this.locators.passwordInput(), password)
    // await this.locators.passwordInput().fill(password);
    this.page.waitForTimeout(2000);
    
    Logger.info("Click on submit button")
    await this.actions.click(this.locators.loginButton);
    // await this.locators.loginButton.click();
  }
}
