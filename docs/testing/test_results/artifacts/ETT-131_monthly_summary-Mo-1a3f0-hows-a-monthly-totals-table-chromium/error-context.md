# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ETT-131_monthly_summary.spec.ts >> Monthly Summary >> TC-005 @ETT-131 Summary page shows a monthly totals table
- Location: tests\ETT-131_monthly_summary.spec.ts:9:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('table')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('table') with timeout 10000ms
  - waiting for getByRole('table')

```

```yaml
- navigation:
  - link "Expenses":
    - /url: /
  - link "Add expense":
    - /url: /expenses/new
  - link "Summary":
    - /url: /summary
- main:
  - heading "Monthly summary" [level=1]
  - paragraph: No expenses recorded.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { addExpense, clearAllExpensesViaUI } from '../utils/app';
  3  | 
  4  | test.describe('Monthly Summary', () => {
  5  |   test.beforeEach(async ({ page }) => {
  6  |     await clearAllExpensesViaUI(page);
  7  |   });
  8  | 
  9  |   test('TC-005 @ETT-131 Summary page shows a monthly totals table', async ({ page }) => {
  10 |     await page.goto('/summary');
  11 |     await expect(page.getByRole('heading', { name: /monthly summary/i })).toBeVisible();
> 12 |     await expect(page.getByRole('table')).toBeVisible();
     |                                           ^ Error: expect(locator).toBeVisible() failed
  13 |   });
  14 | 
  15 |   test('TC-006 @ETT-131 Summary page includes totals for multiple months', async ({ page }) => {
  16 |     await addExpense(page, { date: '2026-10-31', amount: '10.00', category: 'Food', description: 'October' });
  17 |     await addExpense(page, { date: '2026-11-01', amount: '20.00', category: 'Travel', description: 'November' });
  18 | 
  19 |     await page.goto('/summary');
  20 | 
  21 |     // rows contain month and total columns
  22 |     await expect(page.getByRole('row', { name: /2026-11\s+20\.00/ })).toBeVisible();
  23 |     await expect(page.getByRole('row', { name: /2026-10\s+10\.00/ })).toBeVisible();
  24 |   });
  25 | 
  26 |   test('TC-007 @ETT-131 Summary page month links navigate to filtered list view', async ({ page }) => {
  27 |     await addExpense(page, { date: '2026-11-15', amount: '7.00', category: 'Food', description: 'Mid-month' });
  28 | 
  29 |     await page.goto('/summary');
  30 |     await page.getByRole('link', { name: '2026-11' }).click();
  31 |     await expect(page).toHaveURL(/\/?(.*&)?start=2026-11-01/);
  32 |     await expect(page.getByRole('heading', { name: /expenses/i })).toBeVisible();
  33 |   });
  34 | 
  35 |   test('TC-008 @ETT-131 Summary page handles no expenses without errors', async ({ page }) => {
  36 |     await page.goto('/summary');
  37 |     await expect(page.getByText(/no summary data/i)).toBeVisible();
  38 |     await expect(page.getByText(/traceback|error/i)).toHaveCount(0);
  39 |   });
  40 | });
  41 | 
```