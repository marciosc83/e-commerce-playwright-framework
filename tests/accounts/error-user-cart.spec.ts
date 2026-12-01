import { test, expect } from '../fixtures/fixtures';

test.describe('Credential-specific workflow coverage', () => {
  // Disabled until the error account can remove an item from the cart.
  test.fixme('Error user cart actions update the intended items', async ({ login, inventory, header, cart }) => {
    await login.loginAs('ERROR_USER');
    const first = 'Sauce Labs Backpack';
    const second = 'Sauce Labs Bike Light';
    // Capture the remaining item's price before changing the cart.
    const secondPrice = await inventory.product(second).price.innerText();
    await inventory.product(first).add();
    await expect(header.cartBadge).toHaveText('1');
    await inventory.product(second).add();
    await expect(header.cartBadge).toHaveText('2');
    await inventory.product(first).remove();
    /**
     * The error account leaves the item in the cart instead of removing it, so the badge still shows 2.
     * So in a real scenario, a bug would be reported for this behavior.
    */
    await expect(header.cartBadge).toHaveText('1');
    await expect(inventory.product(first).addButton).toBeVisible();
    await expect(inventory.product(second).removeButton).toBeVisible();
    await header.openCart();
    await expect(cart.names).toHaveText(second);
    await expect(cart.prices).toHaveText(secondPrice);
    await expect(cart.quantities).toHaveText('1');
  });
});
