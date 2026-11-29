import { test, expect } from '@playwright/test';
import { users, products, customer, expectedTotals } from '../test-data/testData';

// TC-E2E-01: Complete purchase from login to confirmation
// Precondition: not logged in, cart empty (every test starts in a fresh browser)
test('TS-E2E-01: complete purchase from login to confirmation', async ({ page }) => {
  const expected = expectedTotals.backpackOnly;

  await test.step('Step 1: Log in', async () => {
    await page.goto('/');
    await page.getByTestId('username').fill(users.standard.username);
    await page.getByTestId('password').fill(users.standard.password);
    await page.getByTestId('login-button').click();
    // Expected: the Products page opens
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  await test.step('Step 2: Add Sauce Labs Backpack to the cart', async () => {
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    // Expected: the cart badge shows 1
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  await test.step('Step 3: Open the cart', async () => {
    await page.getByTestId('shopping-cart-link').click();
    // Expected: the cart lists Sauce Labs Backpack at $29.99
    const item = page.getByTestId('inventory-item').filter({ hasText: products.backpack.name });
    await expect(item).toContainText(products.backpack.price);
  });

  await test.step('Step 4: Check out and enter details', async () => {
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill(customer.firstName);
    await page.getByTestId('lastName').fill(customer.lastName);
    await page.getByTestId('postalCode').fill(customer.postalCode);
    await page.getByTestId('continue').click();
    // Expected: the Checkout: Overview page opens
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  });

  await test.step('Step 5: Check the overview and finish', async () => {
    // Expected: Backpack listed, total $32.39 (item $29.99 + tax $2.40)
    await expect(page.getByTestId('inventory-item')).toContainText(products.backpack.name);
    await expect(page.getByTestId('subtotal-label')).toContainText(expected.itemTotal);
    await expect(page.getByTestId('tax-label')).toContainText(expected.tax);
    await expect(page.getByTestId('total-label')).toContainText(expected.total);
    await page.getByTestId('finish').click();
    // Expected: "Thank you for your order!"
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });

  await test.step('Step 6: Back home', async () => {
    await page.getByTestId('back-to-products').click();
    // Expected: the Products page opens and the cart is empty
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });
});