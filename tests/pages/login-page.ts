import { Locator, Page } from '@playwright/test';
import { Account, requiredEnv } from '../helpers/credentials';
import { InventoryPage } from './inventory-page';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async submit(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async loginAs(account: Account): Promise<void> {
    const username = requiredEnv(account);
    const password = requiredEnv('SECRET_KEY');
    await this.goto();
    await this.submit(username, password);
    await new InventoryPage(this.page).waitForLoaded();
  }
}
