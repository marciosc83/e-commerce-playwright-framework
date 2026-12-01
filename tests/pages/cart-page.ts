import { expect, Locator, Page } from '@playwright/test';
import { ProductItem } from './product-item';

export class CartPage {
  readonly names: Locator;
  readonly prices: Locator;
  readonly quantities: Locator;
  private readonly continueButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.quantities = page.getByTestId('item-quantity');
    this.continueButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  product(name: string): ProductItem {
    return new ProductItem(this.page.getByTestId('inventory-item').filter({ hasText: name }));
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
  }
}
