import { test, expect } from '../fixtures/fixtures';
import { requiredEnv } from '../helpers/credentials';

test.describe('Authentication and session workflows', () => {
  test('Locked-out account cannot log in', async ({ login, inventory }) => {
    await login.goto();
    await login.submit(requiredEnv('LOCKED_OUT_USER'), requiredEnv('SECRET_KEY'));
    await expect(login.error).toContainText('locked out');
    await expect(login.loginButton).toBeVisible();
    // A direct inventory URL must not bypass the failed login.
    await inventory.goto();
    await expect(login.loginButton).toBeVisible();
  });
});
