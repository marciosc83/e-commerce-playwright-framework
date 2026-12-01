import { Locator } from '@playwright/test';

export class ProductItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly image: Locator;
  readonly quantity: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.image = root.locator('img');
    this.quantity = root.getByTestId('item-quantity');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async add(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
