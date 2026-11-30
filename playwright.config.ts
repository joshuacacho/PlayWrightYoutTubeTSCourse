import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  //set global timeout for all test cases within our project
    //imagine 100 tests that need to be finished in 1 hour or less
  // globalTimeout: 1 * 60 * 100, // purposely set to fail for 1 ms 
  /* set timeout duration for all tests within test file to finish*/
    // timeout: 1 * 60 * 2000,
  // Assertion timeout setting
    // expect : {
    //   timeout: 10000, // time between start time of attempting to perform action on object and if the end time is greater than timeout value then throw error
    // },
  /* Run tests in files in parallel */
  fullyParallel: true,
  // Run one test file at a time (disables parallel workers)
  // workers: 1,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0, //0, // 2 time retry for CI, if local (our testing) second value (currently 0), set to 2  
  /* Opt out of parallel tests on CI. */
    // It tells Playwright to use 1 worker when running in a Continuous Integration (CI) environment, and to automatically choose the optimal number of parallel workers when running locally on your computer
  workers: process.env.CI ? 1 : 2,  //undefined is default value for playwright to choose # of workers
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['json', { outputFile : 'Reports/json-test-report.json'}], 
    ['junit', { outputFile : 'Reports/junit-test-report.xml'}],  // best for pipeline execution
    ['list'],
    // ['dot'] // created one . per test and if a test fails the . is replaced with an F
     ['allure-playwright']
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    /*
      Add trace: 'retain-on-failure' instead of 'on-first-retry'. You have retries: 0 locally, so on-first-retry never produces a trace. That would have shown you the 418 page immediately:
    */
    trace: 'on', 
    headless: false,
    screenshot: 'only-on-failure',
    // using the common data-test-tab config value we can now call any objects that share that locator
    testIdAttribute: 'data-tab-item',
    // for assigning timeout for elements that need to be interacted with, like .click(), .fill() and .check
    // actionTimeout: 10000

    // video recording config value
    video: 'on'
  },

  /* Configure projects for major browsers */
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
