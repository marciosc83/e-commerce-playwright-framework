import { test, expect } from '../fixtures/fixtures';

test.describe('Catalog and cart workflows', () => {
  test('Cart retains multiple selected products', async ({ login, inventory, details, header, cart }) => {
    await login.loginAs('STANDARD_USER');
    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    // Save inventory prices before adding one item from details and one from the list.
    const prices = await Promise.all(names.map(name => inventory.product(name).price.innerText()));
    await inventory.openProduct(names[0]);
    await details.add();
    await details.back();
    await inventory.product(names[1]).add();
    await expect(header.cartBadge).toHaveText('2');
    await header.openCart();
    for (const [index, name] of names.entries()) {
      const item = cart.product(name);
      await expect(item.quantity).toHaveText('1');
      expect(prices[index]).toBeTruthy();
      await expect(item.price).toHaveText(prices[index]);
    }
    // Removing one item must preserve the other when returning to the catalog.
    await cart.product(names[0]).remove();
    await expect(header.cartBadge).toHaveText('1');
    await expect(cart.names).toHaveText(names[1]);
    await cart.continueShopping();
    await expect(inventory.product(names[1]).removeButton).toBeVisible();
  });
});
