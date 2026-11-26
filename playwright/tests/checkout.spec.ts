import { test, expect } from '@playwright/test';
import { users, products, customer, checkoutRules, expectedTotals } from '../test-data/testData';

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

// TC-CHK-02: order total and tax
test.describe('Checkout totals', () => {

  // Precondition: logged in as standard_user, cart is empty
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(users.standard.username);
    await page.getByTestId('password').fill(users.standard.password);
    await page.getByTestId('login-button').click();
  });

  test('TS-CHK-02: order total and tax are correct', async ({ page }) => {
    const expected = expectedTotals.backpackAndBikeLight;

    // Step 1: Add Backpack and Bike Light to the cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    // Step 2: Open the cart and click Checkout
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(2);
    await page.getByTestId('checkout').click();

    // Step 3: Enter the checkout details and click Continue
    await page.getByTestId('firstName').fill(customer.firstName);
    await page.getByTestId('lastName').fill(customer.lastName);
    await page.getByTestId('postalCode').fill(customer.postalCode);
    await page.getByTestId('continue').click();

    // Step 4: Check products and amounts on the Overview page
    const items = page.getByTestId('inventory-item');
    await expect(items.filter({ hasText: products.backpack.name })).toContainText(products.backpack.price);
    await expect(items.filter({ hasText: products.bikeLight.name })).toContainText(products.bikeLight.price);
    await expect(page.getByTestId('subtotal-label')).toContainText(expected.itemTotal);
    await expect(page.getByTestId('tax-label')).toContainText(expected.tax);
    await expect(page.getByTestId('total-label')).toContainText(expected.total);

    // Step 5: Finish the order
    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });
});