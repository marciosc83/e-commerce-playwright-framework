import { expect, Locator, Page } from '@playwright/test';
import { LoginPage } from './login-page';

export class Header {
  readonly menuButton: Locator;
  readonly cartButton: Locator;
  readonly cartBadge: Locator;
  private readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.cartButton = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.logoutButton = page.getByText('Logout', { exact: true });
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutButton.click();
    await expect(new LoginPage(this.page).loginButton).toBeVisible();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
  }
}
