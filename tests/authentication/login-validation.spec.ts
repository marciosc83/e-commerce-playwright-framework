import { test, expect } from '../fixtures/fixtures';
import { requiredEnv } from '../helpers/credentials';

test.describe('Authentication and session workflows', () => {
  test('Login rejects incomplete and invalid credentials', async ({ login }) => {
    await login.goto();
    // Check required fields in the order enforced by the login form.
    await login.loginButton.click();
    await expect(login.error).toContainText('Username is required');

    await login.username.fill(requiredEnv('STANDARD_USER'));
    await login.loginButton.click();
    await expect(login.error).toContainText('Password is required');

    // Synthetic credentials exercise the invalid-login error without using a real account.
    await login.submit('invalid-test-user', 'invalid-test-password');
    await expect(login.error).toContainText('Username and password do not match');
    await expect(login.loginButton).toBeVisible();
  });
});
