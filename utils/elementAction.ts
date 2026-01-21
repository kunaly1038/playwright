import { Locator } from '@playwright/test';

export default class ElementActions {

  async click(element: Locator) {
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async fill(element: Locator, value: string) {
    await element.waitFor({ state: 'visible' });
    await element.fill(value);
  }

  async getText(element: Locator): Promise<string> {
    await element.waitFor({ state: 'visible' });
    return (await element.textContent()) ?? '';
  }

  async isVisible(element: Locator): Promise<boolean> {
    return await element.isVisible();
  }

  async clearAndFill(element: Locator, value: string) {
    await element.fill('');
    await element.fill(value);
  }

  async getAttribute(element: Locator, attribute: string): Promise<string | null> {
    return await element.getAttribute(attribute);
  }

  async hover(element: Locator) {
    await element.hover();
  }

  async doubleClick(element: Locator) {
    await element.dblclick();
  }
}
