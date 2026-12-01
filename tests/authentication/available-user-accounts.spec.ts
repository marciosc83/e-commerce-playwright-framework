import { test, expect } from '../fixtures/fixtures';
import { Account } from '../helpers/credentials';

test.describe('Authentication and session workflows', () => {
  // Generate an independent login/logout test for each non-standard active account.
  const accounts: Account[] = ['PROBLEM_USER', 'PERFORMANCE_GLITCH_USER', 'ERROR_USER', 'VISUAL_USER'];
  for (const account of accounts) {
    test(`All other provided accounts can authenticate: ${account}`, async ({ login, inventory, header }) => {
      await login.loginAs(account);
      await expect(inventory.heading).toBeVisible();
      await header.logout();
    });
  }
});
