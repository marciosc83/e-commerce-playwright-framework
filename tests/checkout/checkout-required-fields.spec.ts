import { test, expect } from '@playwright/test';
import { addProduct, checkout, login } from '../helpers/shop';

test.describe('Checkout workflows', () => {
  test('Checkout information fields are required', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    await addProduct(page, 'Sauce Labs Backpack');
    await checkout(page);
    const first = page.getByRole('textbox', { name: 'First Name' });
    const last = page.getByRole('textbox', { name: 'Last Name' });
    const postal = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    await expect(first).toBeVisible();
    await expect(last).toBeVisible();
    await expect(postal).toBeVisible();

    // Fill one field at a time to verify each required-field error.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByTestId('error')).toContainText('First Name is required');
    await first.fill('Test');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByTestId('error')).toContainText('Last Name is required');
    await last.fill('Shopper');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByTestId('error')).toContainText('Postal Code is required');
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await postal.fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  });
});
