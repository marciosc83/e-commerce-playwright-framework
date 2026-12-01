import { test, expect } from '@playwright/test';
import { addProduct, login, openCart, openProduct, product } from '../helpers/shop';

test.describe('Catalog and cart workflows', () => {
  test('Cart retains multiple selected products', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    // Save inventory prices before adding one item from details and one from the list.
    const prices = await Promise.all(names.map(name => product(page, name).getByTestId('inventory-item-price').innerText()));
    await openProduct(page, names[0]);
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('button', { name: 'Back to products' }).click();
    await addProduct(page, names[1]);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await openCart(page);
    for (const [index, name] of names.entries()) {
      const item = page.getByTestId('inventory-item').filter({ hasText: name });
      await expect(item.getByTestId('item-quantity')).toHaveText('1');
      expect(prices[index]).toBeTruthy();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(prices[index]);
    }
    // Removing one item must preserve the other when returning to the catalog.
    await page.getByTestId('inventory-item').filter({ hasText: names[0] }).getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(page.getByTestId('inventory-item-name')).toHaveText(names[1]);
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(product(page, names[1]).getByRole('button', { name: 'Remove' })).toBeVisible();
  });
});
