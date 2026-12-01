import { test, expect } from '@playwright/test';
import { login, logout } from '../helpers/shop';

test.describe('Authentication and session workflows', () => {
  test('Standard user can log in and log out', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await login(page, 'STANDARD_USER');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    await logout(page);
    // Confirm logout also prevents direct access to an authenticated page.
    await page.goto('/inventory.html');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
