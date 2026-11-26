import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',      // lets getByTestId() use the site's data-test attributes
    screenshot: 'only-on-failure',     // evidence for defects (plan section 12)
    trace: 'retain-on-failure',
  },
  // Chromium only: cross-browser testing is out of scope (plan section 4)
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});