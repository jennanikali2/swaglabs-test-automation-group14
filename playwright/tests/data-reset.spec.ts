import { test, expect } from '@playwright/test';
import { users } from '../test-data/testData';

test('Reset App State clears shopping cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', users.standard.username);
  await page.fill('#password', users.standard.password);
  await page.click('#login-button');

  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('#add-to-cart-sauce-labs-bike-light').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  await page.click('#react-burger-menu-btn');
  await page.click('#reset_sidebar_link');

  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});