import { test, expect } from '../fixtures/fixtures';

test.describe('Credential-specific workflow coverage', () => {
  test('Performance glitch user eventually reaches inventory', async ({ login, inventory }) => {
    // Login waits for inventory to load without relying on a fixed sleep.
    await login.loginAs('PERFORMANCE_GLITCH_USER');
    await expect(inventory.heading).toBeVisible();
    await expect(inventory.items).toHaveCount(6);
    await expect(inventory.sort).toBeVisible();
  });
});
