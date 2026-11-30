# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ETT-131_monthly_summary.spec.ts >> Monthly Summary >> TC-007 @ETT-131 Summary page month links navigate to filtered list view
- Location: tests\ETT-131_monthly_summary.spec.ts:26:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: '2026-11' })

```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - navigation [ref=f4e2]:
    - link "Expenses" [ref=f4e3] [cursor=pointer]:
      - /url: /
    - link "Add expense" [ref=f4e4] [cursor=pointer]:
      - /url: /expenses/new
    - link "Summary" [ref=f4e5] [cursor=pointer]:
      - /url: /summary
  - main [ref=f4e6]:
    - heading "Monthly summary" [level=1] [ref=f4e7]
    - table [ref=f4e9]:
      - rowgroup [ref=f4e10]:
        - row [ref=f4e11]:
          - columnheader "Month" [ref=f4e12]
          - columnheader "Total" [ref=f4e13]
      - rowgroup [ref=f4e14]:
        - row [ref=f4e15]:
          - cell "2026-11" [ref=f4e16]
          - cell "7.00" [ref=f4e17]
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
  12 |     await expect(page.getByRole('table')).toBeVisible();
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
> 30 |     await page.getByRole('link', { name: '2026-11' }).click();
     |                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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