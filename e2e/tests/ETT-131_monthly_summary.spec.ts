import { test, expect } from '../fixtures/base';
import { createExpense } from '../utils/app';

test.describe('ETT-131 Monthly summary page', () => {
  test('TC-ETT-131-001 @ETT-131 summary page loads', async ({ page }) => {
    await page.goto('/summary');
    await expect(page).toHaveTitle(/summary/i);
    await expect(page.getByRole('heading', { name: /summary/i })).toBeVisible();
  });

  test('TC-ETT-131-002 @ETT-131 summary shows totals for multiple months', async ({ page }) => {
    await createExpense(page, { date: '2026-10-15', amount: '10.00', category: 'Food', description: 'Oct' });
    await createExpense(page, { date: '2026-10-20', amount: '5.00', category: 'Travel', description: 'Oct2' });
    await createExpense(page, { date: '2026-11-01', amount: '7.00', category: 'Food', description: 'Nov' });

    await page.goto('/summary');

    await expect(page.getByText('2026-10')).toBeVisible();
    await expect(page.getByText('15.00')).toBeVisible();

    await expect(page.getByText('2026-11')).toBeVisible();
    await expect(page.getByText('7.00')).toBeVisible();
  });

  test('TC-ETT-131-003 @ETT-131 summary month link navigates to filtered list', async ({ page }) => {
    await createExpense(page, { date: '2026-11-05', amount: '3.00', category: 'Food', description: 'LinkTest' });

    await page.goto('/summary');

    const monthLink = page.getByRole('link', { name: /2026-11/ });
    await expect(monthLink).toBeVisible();
    await monthLink.click();

    await expect(page).toHaveURL(/start=2026-11-01/);
    await expect(page.getByRole('heading', { name: /expenses/i })).toBeVisible();
  });
});
