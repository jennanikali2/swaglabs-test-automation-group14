import { test, expect } from '@playwright/test';
import { users, products, checkoutRules } from '../test-data/testData';

// TS-CHK-01 rule R1 (first name missing)
test.describe('Checkout', () => {
// Precondition (runs before every test in this group):
// logged in as standard_user, with the Backpack in the cart, on the Cart page
test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(users.standard.username);
    await page.getByTestId('password').fill(users.standard.password);
    await page.getByTestId('login-button').click();

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
  });

  // TC-CHK-01: one test per decision-table rule (R1–R3 negative, R4 positive)
  for (const rule of checkoutRules) {
    test(`TS-CHK-01 ${rule.id}: ${rule.description}`, async ({ page }) => {

      // Step 1: Click Checkout
      await page.getByTestId('checkout').click();

      // Step 2: Enter the form data for this rule
      await page.getByTestId('firstName').fill(rule.firstName);
      await page.getByTestId('lastName').fill(rule.lastName);
      await page.getByTestId('postalCode').fill(rule.postalCode);

      // Step 3: Click Continue
      await page.getByTestId('continue').click();

      // Expected outcome
      if (rule.error) {
        // R1–R3: error shown, user stays on the form
        await expect(page.getByTestId('error')).toHaveText(rule.error);
        await expect(page).toHaveURL(/checkout-step-one/);
      } else {
        // R4: no error, Overview page opens
        await expect(page.getByTestId('error')).toBeHidden();
        await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
      }
    });
  }
});