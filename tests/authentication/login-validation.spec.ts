import { test, expect } from '@playwright/test';
import { requiredEnv } from '../helpers/shop';

test.describe('Authentication and session workflows', () => {
  test('Login rejects incomplete and invalid credentials', async ({ page }) => {
    await page.goto('/');
    // Check required fields in the order enforced by the login form.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toContainText('Username is required');

    await page.getByRole('textbox', { name: 'Username' }).fill(requiredEnv('STANDARD_USER'));
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toContainText('Password is required');

    // Synthetic credentials exercise the invalid-login error without using a real account.
    await page.getByRole('textbox', { name: 'Username' }).fill('invalid-test-user');
    await page.getByRole('textbox', { name: 'Password' }).fill('invalid-test-password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toContainText('Username and password do not match');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
