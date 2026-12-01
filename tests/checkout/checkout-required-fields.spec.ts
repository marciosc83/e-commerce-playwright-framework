import { test, expect } from '../fixtures/fixtures';

test.describe('Checkout workflows', () => {
  test('Checkout information fields are required', async ({ page, login, inventory, header, cart, checkoutInformation }) => {
    await login.loginAs('STANDARD_USER');
    await inventory.product('Sauce Labs Backpack').add();
    await header.openCart();
    await cart.checkout();
    const { firstName: first, lastName: last, postalCode: postal } = checkoutInformation;
    await expect(first).toBeVisible();
    await expect(last).toBeVisible();
    await expect(postal).toBeVisible();

    // Fill one field at a time to verify each required-field error.
    await checkoutInformation.continue();
    await expect(checkoutInformation.error).toContainText('First Name is required');
    await first.fill('Test');
    await checkoutInformation.continue();
    await expect(checkoutInformation.error).toContainText('Last Name is required');
    await last.fill('Shopper');
    await checkoutInformation.continue();
    await expect(checkoutInformation.error).toContainText('Postal Code is required');
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await postal.fill('12345');
    await checkoutInformation.continue();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  });
});
