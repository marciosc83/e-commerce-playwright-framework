import { test, expect } from '@playwright/test';
import { addProduct, login, openCart, product } from '../helpers/shop';

test.describe('Credential-specific workflow coverage', () => {
  // Disabled until the error account can remove an item from the cart.
  test.fixme('Error user cart actions update the intended items', async ({ page }) => {
    await login(page, 'ERROR_USER');
    const first = 'Sauce Labs Backpack';
    const second = 'Sauce Labs Bike Light';
    // Capture the remaining item's price before changing the cart.
    const secondPrice = await product(page, second).getByTestId('inventory-item-price').innerText();
    await addProduct(page, first);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await addProduct(page, second);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await product(page, first).getByRole('button', { name: 'Remove' }).click();
    /**
     * The error account leaves the item in the cart instead of removing it, so the badge still shows 2.
     * So in a real scenario, a bug would be reported for this behavior.
    */
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await expect(product(page, first).getByRole('button', { name: 'Add to cart' })).toBeVisible();
    await expect(product(page, second).getByRole('button', { name: 'Remove' })).toBeVisible();
    await openCart(page);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(second);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(secondPrice);
    await expect(page.getByTestId('item-quantity')).toHaveText('1');
  });
});
