import { expect, Locator, Page } from '@playwright/test';
import { ProductItem } from './product-item';

export class InventoryPage {
  readonly heading: Locator;
  readonly items: Locator;
  readonly names: Locator;
  readonly prices: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Products', { exact: true });
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.sort = page.getByRole('combobox', { name: 'Sort products' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html$/, { timeout: 15_000 });
    await expect(this.items).toHaveCount(6, { timeout: 15_000 });
  }

  product(name: string): ProductItem {
    return new ProductItem(this.page.locator('.inventory_item').filter({
      has: this.page.getByText(name, { exact: true }),
    }));
  }

  async openProduct(name: string): Promise<void> {
    await this.product(name).name.click();
    await expect(this.page).toHaveURL(/\/inventory-item\.html\?/, { timeout: 15_000 });
    await expect(this.page.getByRole('button', { name: 'Back to products' })).toBeVisible();
  }

  async catalog() {
    return this.items.evaluateAll(items => items.map(item => ({
      name: item.querySelector('[data-test="inventory-item-name"]')?.textContent?.trim(),
      price: item.querySelector('[data-test="inventory-item-price"]')?.textContent?.trim(),
      image: item.querySelector('img')?.getAttribute('src'),
    })));
  }

  async layout() {
    return this.items.evaluateAll(cards => cards.map(card => {
      const cardRect = card.getBoundingClientRect();
      const position = (selector: string) => {
        const element = card.querySelector(selector);
        if (!element) throw new Error(`Missing product element: ${selector}`);
        const rect = element.getBoundingClientRect();
        return [Math.round(rect.x - cardRect.x), Math.round(rect.y - cardRect.y)];
      };
      const title = card.querySelector('[data-test="inventory-item-name"]');
      if (!title) throw new Error('Missing product title');
      return {
        name: title.textContent,
        image: position('img'),
        title: position('[data-test="inventory-item-name"]'),
        titleAlignment: getComputedStyle(title).textAlign,
        price: position('[data-test="inventory-item-price"]'),
      };
    }));
  }
}
