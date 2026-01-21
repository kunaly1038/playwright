import { Page } from '@playwright/test';

export default class BaseLocators {
  constructor(protected page: Page) {}
}
