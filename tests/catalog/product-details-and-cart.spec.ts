import { test, expect } from '../fixtures/fixtures';

test.describe('Catalog and cart workflows', () => {
  test('Product details and cart add/remove stay consistent', async ({ login, inventory, details, header, cart }) => {
    await login.loginAs('STANDARD_USER');
    await expect(header.cartBadge).toHaveCount(0);
    const card = inventory.product('Sauce Labs Backpack');
    // Compare the same inventory price with the detail page and cart.
    const price = await card.price.innerText();
    expect(price).toBeTruthy();
    await inventory.openProduct('Sauce Labs Backpack');
    await expect(details.name).toHaveText('Sauce Labs Backpack');
    await expect(details.description).not.toBeEmpty();
    await expect(details.price).toHaveText(price);
    await details.add();
    await expect(header.cartBadge).toHaveText('1');
    await expect(details.removeButton).toBeVisible();
    await header.openCart();
    await expect(cart.names).toHaveText('Sauce Labs Backpack');
    await expect(cart.quantities).toHaveText('1');
    await expect(cart.prices).toHaveText(price);
    await cart.product('Sauce Labs Backpack').remove();
    // An empty cart has no badge, rather than a badge displaying zero.
    await expect(header.cartBadge).toHaveCount(0);
    await cart.continueShopping();
    await expect(inventory.product('Sauce Labs Backpack').addButton).toBeVisible();
  });
});
