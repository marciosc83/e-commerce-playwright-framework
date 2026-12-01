import { test, expect } from '../fixtures/fixtures';

test.describe('Authentication and session workflows', () => {
  test('Standard user can log in and log out', async ({ login, inventory, header }) => {
    await login.goto();
    await expect(login.username).toBeVisible();
    await expect(login.password).toBeVisible();
    await expect(login.loginButton).toBeVisible();
    await login.loginAs('STANDARD_USER');
    await expect(inventory.heading).toBeVisible();
    await expect(header.cartBadge).toHaveCount(0);
    await header.logout();
    // Confirm logout also prevents direct access to an authenticated page.
    await inventory.goto();
    await expect(login.loginButton).toBeVisible();
  });
});
