import { test, expect } from '@playwright/test';
import { addExpense, clearAllExpensesViaUI, downloadCsv } from '../utils/app';

test.describe('CSV Export', () => {
  test.beforeEach(async ({ page }) => {
    await clearAllExpensesViaUI(page);
  });

  test('TC-001 @ETT-129 Export CSV from list downloads a CSV with header', async ({ page }) => {
    await page.goto('/');
    const csv = await downloadCsv(page);
    const firstLine = csv.split(/\r?\n/)[0];
    expect(firstLine).toBe('date,category,description,amount');
  });

  test('TC-002 @ETT-129 Export CSV includes newly created expense', async ({ page }) => {
    await addExpense(page, { date: '2026-11-05', amount: '12.34', category: 'Food', description: 'Lunch' });
    const csv = await downloadCsv(page);
    expect(csv).toContain('2026-11-05,Food,Lunch,12.34');
  });

  test('TC-003 @ETT-129 Export CSV respects category filter', async ({ page }) => {
    await addExpense(page, { date: '2026-11-01', amount: '10.00', category: 'Food', description: 'Groceries' });
    await addExpense(page, { date: '2026-11-02', amount: '20.00', category: 'Travel', description: 'Taxi' });

    await page.goto('/?category=Food');
    await expect(page.getByRole('combobox', { name: /category/i })).toHaveValue('Food');

    const csv = await downloadCsv(page);
    expect(csv).toContain('Food');
    expect(csv).not.toContain('Travel');
  });

  test('TC-004 @ETT-129 Export CSV escapes commas and quotes in description', async ({ page }) => {
    const desc = 'Note with a comma, and a "quote"';
    await addExpense(page, { date: '2026-11-06', amount: '5.00', category: 'Other', description: desc });
    const csv = await downloadCsv(page);

    // CSV writer should quote fields with commas/quotes
    expect(csv).toMatch(/2026-11-06,Other,"Note with a comma, and a ""quote""",5\.00/);
  });
});
