import { test, expect } from '@playwright/test';

test('standard user can log in', async ({ page }) => {
  // Step 1: open the site
  await page.goto('https://www.saucedemo.com/');

  // Step 2: enter the username and password
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Step 3: click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Expected result: the Products page appears
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});


test('locked out user cannot log in', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Expected result: an error message appears
  await expect(page.getByText('this user has been locked out')).toBeVisible();
});