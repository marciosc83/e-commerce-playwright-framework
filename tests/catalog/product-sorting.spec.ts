import { test, expect } from '@playwright/test';
import { login } from '../helpers/shop';

test.describe('Catalog and cart workflows', () => {
  test('Products can be sorted by each available order', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    const names = page.getByTestId('inventory-item-name');
    const prices = page.getByTestId('inventory-item-price');
    const sort = page.getByRole('combobox', { name: 'Sort products' });
    await expect(names).toHaveCount(6);
    await expect(sort).toHaveValue('az');
    let values = await names.allTextContents();
    expect(values).toEqual([...values].sort());

    await sort.selectOption('za');
    values = await names.allTextContents();
    expect(values).toEqual([...values].sort().reverse());

    // Parse prices as numbers; direction reverses the numeric comparator for descending order.
    for (const [option, direction] of [['lohi', 1], ['hilo', -1]] as const) {
      await sort.selectOption(option);
      const amounts = (await prices.allTextContents()).map(value => Number(value.replace('$', '')));
      expect(amounts.every(Number.isFinite)).toBe(true);
      expect(amounts).toEqual([...amounts].sort((a, b) => direction * (a - b)));
    }
  });
});
