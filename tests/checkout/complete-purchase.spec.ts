import { test, expect } from '@playwright/test';
import { addProduct, checkout, login, product } from '../helpers/shop';

test.describe('Checkout workflows', () => {
  test('Standard user completes a purchase', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    const names = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
    // Preserve inventory prices for comparison with the checkout overview.
    const prices = await Promise.all(names.map(name => product(page, name).getByTestId('inventory-item-price').innerText()));
    for (const name of names) await addProduct(page, name);
    await checkout(page);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Shopper');
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    for (const [index, name] of names.entries()) {
      const item = page.getByTestId('inventory-item').filter({ hasText: name });
      await expect(item.getByTestId('inventory-item-name')).toHaveText(name);
      await expect(item.getByTestId('inventory-item-price')).toHaveText(prices[index]);
      await expect(item.getByTestId('item-quantity')).toHaveText('1');
    }

    // Compare monetary values in cents to avoid floating-point rounding errors.
    const parseMoney = (text: string) => {
      const match = text.match(/\$(\d+\.\d{2})/);
      expect(match).not.toBeNull();
      return Math.round(Number(match?.[1]) * 100);
    };
    const subtotal = parseMoney(await page.getByTestId('subtotal-label').innerText());
    const tax = parseMoney(await page.getByTestId('tax-label').innerText());
    const total = parseMoney(await page.getByTestId('total-label').innerText());
    expect(subtotal).toBe(prices.reduce((sum, price) => sum + parseMoney(price), 0));
    expect(total).toBe(subtotal + tax);

    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByTestId('complete-header')).toContainText('Thank you for your order');
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
