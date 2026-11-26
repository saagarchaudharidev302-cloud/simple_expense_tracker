import { test, expect } from '@playwright/test';
import { addExpense, clearAllExpensesViaUI } from '../utils/app';

test.describe('Monthly Summary', () => {
  test.beforeEach(async ({ page }) => {
    await clearAllExpensesViaUI(page);
  });

  test('TC-005 @ETT-131 Summary page shows a monthly totals table', async ({ page }) => {
    await page.goto('/summary');
    await expect(page.getByRole('heading', { name: /monthly summary/i })).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
  });

  test('TC-006 @ETT-131 Summary page includes totals for multiple months', async ({ page }) => {
    await addExpense(page, { date: '2026-10-31', amount: '10.00', category: 'Food', description: 'October' });
    await addExpense(page, { date: '2026-11-01', amount: '20.00', category: 'Travel', description: 'November' });

    await page.goto('/summary');

    // rows contain month and total columns
    await expect(page.getByRole('row', { name: /2026-11\s+20\.00/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /2026-10\s+10\.00/ })).toBeVisible();
  });

  test('TC-007 @ETT-131 Summary page month links navigate to filtered list view', async ({ page }) => {
    await addExpense(page, { date: '2026-11-15', amount: '7.00', category: 'Food', description: 'Mid-month' });

    await page.goto('/summary');
    await page.getByRole('link', { name: '2026-11' }).click();
    await expect(page).toHaveURL(/\/?(.*&)?start=2026-11-01/);
    await expect(page.getByRole('heading', { name: /expenses/i })).toBeVisible();
  });

  test('TC-008 @ETT-131 Summary page handles no expenses without errors', async ({ page }) => {
    await page.goto('/summary');
    await expect(page.getByText(/no summary data/i)).toBeVisible();
    await expect(page.getByText(/traceback|error/i)).toHaveCount(0);
  });
});
