import { Locator, Page } from '@playwright/test';
import { ProductItem } from './product-item';

export class CheckoutInformationPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly error: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.error = page.getByTestId('error');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async fill(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }
}

export class CheckoutOverviewPage {
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  product(name: string): ProductItem {
    return new ProductItem(this.page.getByTestId('inventory-item').filter({ hasText: name }));
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}

export class CheckoutCompletePage {
  readonly heading: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByTestId('complete-header');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
