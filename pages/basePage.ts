import { Page } from '@playwright/test';
import Logger from '../utils/logger';

export default class BasePage {
  constructor(protected page: Page) {}

  
  async waitForNetworkIdle() {
    Logger.info("Waiting for page to Load")
    await this.page.waitForLoadState('networkidle');
  }
}
