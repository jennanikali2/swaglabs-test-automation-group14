import { test, expect } from '@playwright/test';
import { users } from '../test-data/testData';

test('Problem user can login', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', users.problem.username);
  await page.fill('#password', users.problem.password);

  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);
});

test('Error user can login', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', users.error.username);
  await page.fill('#password', users.error.password);

  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);
});