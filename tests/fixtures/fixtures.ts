import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/cart-page';
import { CheckoutCompletePage, CheckoutInformationPage, CheckoutOverviewPage } from '../pages/checkout-page';
import { Header } from '../pages/header';
import { InventoryPage } from '../pages/inventory-page';
import { LoginPage } from '../pages/login-page';
import { ProductDetailsPage } from '../pages/product-details-page';

type Pages = {
  login: LoginPage;
  header: Header;
  inventory: InventoryPage;
  details: ProductDetailsPage;
  cart: CartPage;
  checkoutInformation: CheckoutInformationPage;
  checkoutOverview: CheckoutOverviewPage;
  checkoutComplete: CheckoutCompletePage;
};

export const test = base.extend<Pages>({
  login: async ({ page }, use) => { await use(new LoginPage(page)); },
  header: async ({ page }, use) => { await use(new Header(page)); },
  inventory: async ({ page }, use) => { await use(new InventoryPage(page)); },
  details: async ({ page }, use) => { await use(new ProductDetailsPage(page)); },
  cart: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutInformation: async ({ page }, use) => { await use(new CheckoutInformationPage(page)); },
  checkoutOverview: async ({ page }, use) => { await use(new CheckoutOverviewPage(page)); },
  checkoutComplete: async ({ page }, use) => { await use(new CheckoutCompletePage(page)); },
});

export { expect };
