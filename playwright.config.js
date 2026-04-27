// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
  ['html'],
  ['junit', { outputFile: 'results.xml' }]
],

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',

    screenshot: 'only-on-failure',
    video: 'on',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium', // ✅ instead of device preset
        headless: false,

        viewport: null, // ✅ enables maximize

        launchOptions: {
          args: ['--start-maximized'], // ✅ opens full screen
        },
      },
    },
  ],
});