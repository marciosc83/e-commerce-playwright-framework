import { expect, Page } from '@playwright/test';

export type Account =
  | 'STANDARD_USER'
  | 'LOCKED_OUT_USER'
  | 'PROBLEM_USER'
  | 'PERFORMANCE_GLITCH_USER'
  | 'ERROR_USER'
  | 'VISUAL_USER';

export function requiredEnv(name: Account | 'SECRET_KEY'): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export async function login(page: Page, account: Account): Promise<void> {
  const username = requiredEnv(account);
  const password = requiredEnv('SECRET_KEY');
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/inventory\.html$/, { timeout: 15_000 });
  await expect(page.getByTestId('inventory-item')).toHaveCount(6, { timeout: 15_000 });
}

export async function logout(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByText('Logout', { exact: true }).click();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
}

export function product(page: Page, name: string) {
  return page.locator('.inventory_item').filter({
    has: page.getByText(name, { exact: true }),
  });
}

export async function addProduct(page: Page, name: string): Promise<void> {
  await product(page, name).getByRole('button', { name: 'Add to cart' }).click();
}

export async function openProduct(page: Page, name: string): Promise<void> {
  await product(page, name).getByText(name, { exact: true }).click();
  await expect(page).toHaveURL(/\/inventory-item\.html\?/, { timeout: 15_000 });
  await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
}

export async function openCart(page: Page): Promise<void> {
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
}

export async function checkout(page: Page): Promise<void> {
  await openCart(page);
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
}
