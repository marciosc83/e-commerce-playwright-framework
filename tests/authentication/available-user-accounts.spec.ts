import { test, expect } from '@playwright/test';
import { Account, login, logout } from '../helpers/shop';

test.describe('Authentication and session workflows', () => {
  // Generate an independent login/logout test for each non-standard active account.
  const accounts: Account[] = ['PROBLEM_USER', 'PERFORMANCE_GLITCH_USER', 'ERROR_USER', 'VISUAL_USER'];
  for (const account of accounts) {
    test(`All other provided accounts can authenticate: ${account}`, async ({ page }) => {
      await login(page, account);
      await expect(page.getByText('Products', { exact: true })).toBeVisible();
      await logout(page);
    });
  }
});
