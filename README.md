# playwright

playwright-enterprise-framework/
│
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── .gitignore
├── README.md
│
├── src/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── DashboardPage.ts
│   │
│   ├── locators/
│   │   ├── BaseLocators.ts
│   │   ├── LoginLocators.ts
│   │   └── DashboardLocators.ts
│   │
│   ├── fixtures/
│   │   └── testFixture.ts
│   │
│   ├── utils/
│   │   ├── env.ts
│   │   ├── waitUtils.tsś
│   │   └── testData.ts
│   │
│   └── config/
│       └── urls.ts
│
├── tests/
│   ├── login.spec.ts
│   └── dashboard.spec.ts
│
├── test-results/
└── playwright-report/

# Playwright Enterprise Framework

## Features
- Page Object Model
- Locator separation
- Fixtures for dependency injection
- Scalable enterprise structure

## Run tests
npm install
npx playwright install
npm test


## Running test scripts
npx playwright test tests/searchUser.spec.ts:5 
npx playwright test -g "TES3_Verify user is able to search for the user"
npx playwright test tests/searchUser.spec.ts

setTimeout(() => { debugger; }, 5000);