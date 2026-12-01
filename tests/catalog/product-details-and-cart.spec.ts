import { test, expect } from '@playwright/test';
import { login, openCart, openProduct, product } from '../helpers/shop';

test.describe('Catalog and cart workflows', () => {
  test('Product details and cart add/remove stay consistent', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    const card = product(page, 'Sauce Labs Backpack');
    // Compare the same inventory price with the detail page and cart.
    const price = await card.getByTestId('inventory-item-price').innerText();
    expect(price).toBeTruthy();
    await openProduct(page, 'Sauce Labs Backpack');
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await expect(page.getByTestId('inventory-item-desc')).not.toBeEmpty();
    await expect(page.getByTestId('inventory-item-price')).toHaveText(price);
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    await openCart(page);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await expect(page.getByTestId('item-quantity')).toHaveText('1');
    await expect(page.getByTestId('inventory-item-price')).toHaveText(price);
    await page.getByRole('button', { name: 'Remove' }).click();
    // An empty cart has no badge, rather than a badge displaying zero.
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(product(page, 'Sauce Labs Backpack').getByRole('button', { name: 'Add to cart' })).toBeVisible();
  });
});
