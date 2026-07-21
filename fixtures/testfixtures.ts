import { test as base } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import UserPage from '../pages/userPage';


type Pages = {
  loginPage: LoginPage;
  userPage: UserPage;
};

// here we are creating object becuase we dont need to call these again and again in the test cases.
//  we can directly use it in the test cases.
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  userPage: async ({ page }, use) => {
    await use(new UserPage(page));
  }
});

export { expect } from '@playwright/test';
