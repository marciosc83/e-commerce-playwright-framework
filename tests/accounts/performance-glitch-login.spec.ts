import { test, expect } from '@playwright/test';
import { login } from '../helpers/shop';

test.describe('Credential-specific workflow coverage', () => {
  test('Performance glitch user eventually reaches inventory', async ({ page }) => {
    // The login helper waits for inventory to load without relying on a fixed sleep.
    await login(page, 'PERFORMANCE_GLITCH_USER');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
  });
});
