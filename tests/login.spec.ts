import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('standard user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('locked out user cannot log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(page.getByText('this user has been locked out')).toBeVisible();
});