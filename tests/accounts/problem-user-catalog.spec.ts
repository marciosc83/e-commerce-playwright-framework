import { test, expect } from '../fixtures/fixtures';

test.describe('Credential-specific workflow coverage', () => {
  // Disabled while the problem account displays incorrect product images.
  test.fixme('Problem user catalog data matches product details', async ({ login, header, inventory, details, cart }) => {
    await login.loginAs('STANDARD_USER');
    // Use the standard account's catalog as the reference for the problem account.
    const baseline = await inventory.catalog();
    expect(baseline).toHaveLength(6);
    await header.logout();
    await login.loginAs('PROBLEM_USER');

    // Compare each product across the inventory and detail views.
    for (const expected of baseline) {
      expect(expected.name).toBeTruthy();
      expect(expected.price).toBeTruthy();
      expect(expected.image).toBeTruthy();
      const name = expected.name ?? '';
      const card = inventory.product(name);
      await expect(card.price).toHaveText(expected.price ?? '');
      /**
       * The problem account shows a placeholder image instead of the selected product.
       * This is a known issue with the problem user account and in a real scenario, a bug would be reported for this behavior.
       **/
      await expect(card.image).toHaveAttribute('src', expected.image ?? '');
      await inventory.openProduct(name);
      await expect(details.name).toHaveText(name);
      await expect(details.price).toHaveText(expected.price ?? '');
      await expect(details.image).toHaveAttribute('src', expected.image ?? '');
      await details.back();
    }
    const selected = baseline[0];
    await inventory.product(selected.name ?? '').add();
    await header.openCart();
    await expect(cart.names).toHaveText(selected.name ?? '');
    await expect(cart.prices).toHaveText(selected.price ?? '');
    await expect(cart.quantities).toHaveText('1');
  });
});
