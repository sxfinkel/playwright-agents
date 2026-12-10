import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { invalidLogins } from '../test-data/invalid-logins';

test('standard user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

for (const data of invalidLogins) {
  test(`login is refused: ${data.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(data.username, data.password);

    await expect(page.getByText(data.error)).toBeVisible();
  });
}