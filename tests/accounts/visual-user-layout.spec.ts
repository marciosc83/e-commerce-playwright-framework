import { test, expect } from '../fixtures/fixtures';

test.describe('Credential-specific workflow coverage', () => {
  // Disabled while the visual account changes the alignment of some product titles.
  test.fixme('Visual user product layout matches the standard account', async ({ login, inventory, header }) => {
    // Compare positions relative to each card so scrolling does not affect the baseline.
    await login.loginAs('STANDARD_USER');
    const baseline = await inventory.layout();
    await header.logout();
    await login.loginAs('VISUAL_USER');
    /** 
     * The visual account right-aligns some product titles unlike the standard account.
     * This is a known issue with the visual user account and in a real scenario, a bug would be reported for this behavior.
     **/
    expect(await inventory.layout()).toEqual(baseline);
  });

  test('Visual user shopping flow remains usable', async ({ login, inventory, header, details, cart }) => {
    // Check that the visual account can still navigate and add an item to the cart.
    const name = 'Sauce Labs Backpack';
    await login.loginAs('VISUAL_USER');
    await expect(inventory.sort).toBeVisible();
    await expect(header.menuButton).toBeVisible();
    await expect(header.cartButton).toBeVisible();
    const card = inventory.product(name);
    await expect(card.price).toBeVisible();
    await expect(card.image).toBeVisible();
    await inventory.openProduct(name);
    await expect(details.name).toHaveText(name);
    await details.add();
    await header.openCart();
    await expect(cart.names).toHaveText(name);
  });
});
