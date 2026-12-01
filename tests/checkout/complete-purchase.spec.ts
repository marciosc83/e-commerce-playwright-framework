import { test, expect } from '../fixtures/fixtures';

test.describe('Checkout workflows', () => {
  test('Standard user completes a purchase', async ({ page, login, inventory, header, cart, checkoutInformation, checkoutOverview, checkoutComplete }) => {
    await login.loginAs('STANDARD_USER');
    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    // Preserve inventory prices for comparison with the checkout overview.
    const prices = await Promise.all(names.map(name => inventory.product(name).price.innerText()));
    for (const name of names) await inventory.product(name).add();
    await header.openCart();
    await cart.checkout();
    await expect(header.cartBadge).toHaveText('2');
    await checkoutInformation.fill('Test', 'Shopper', '12345');
    await checkoutInformation.continue();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    for (const [index, name] of names.entries()) {
      const item = checkoutOverview.product(name);
      await expect(item.name).toHaveText(name);
      await expect(item.price).toHaveText(prices[index]);
      await expect(item.quantity).not.toHaveText('1');
    }

    // Compare monetary values in cents to avoid floating-point rounding errors.
    const parseMoney = (text: string) => {
      const match = text.match(/\$(\d+\.\d{2})/);
      expect(match).not.toBeNull();
      return Math.round(Number(match?.[1]) * 100);
    };
    const subtotal = parseMoney(await checkoutOverview.subtotal.innerText());
    const tax = parseMoney(await checkoutOverview.tax.innerText());
    const total = parseMoney(await checkoutOverview.total.innerText());
    expect(subtotal).toBe(prices.reduce((sum, price) => sum + parseMoney(price), 0));
    expect(total).toBe(subtotal + tax);

    await checkoutOverview.finish();
    await expect(checkoutComplete.heading).toContainText('Thank you for your order');
    await checkoutComplete.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
