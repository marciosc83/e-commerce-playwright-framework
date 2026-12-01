import { test, expect } from '@playwright/test';
import { requiredEnv } from '../helpers/shop';

test.describe('Authentication and session workflows', () => {
  test('Locked-out account cannot log in', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Username' }).fill(requiredEnv('LOCKED_OUT_USER'));
    await page.getByRole('textbox', { name: 'Password' }).fill(requiredEnv('SECRET_KEY'));
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toContainText('locked out');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    // A direct inventory URL must not bypass the failed login.
    await page.goto('/inventory.html');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
