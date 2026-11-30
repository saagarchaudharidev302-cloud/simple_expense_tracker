# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ETT-131_monthly_summary.spec.ts >> Monthly Summary >> TC-008 @ETT-131 Summary page handles no expenses without errors
- Location: tests\ETT-131_monthly_summary.spec.ts:35:3

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: page.waitForURL: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - navigation [ref=f2e2]:
    - link "Expenses" [ref=f2e3] [cursor=pointer]:
      - /url: /
    - link "Add expense" [ref=f2e4] [cursor=pointer]:
      - /url: /expenses/new
    - link "Summary" [ref=f2e5] [cursor=pointer]:
      - /url: /summary
  - main [ref=f2e6]:
    - heading "Expenses" [level=1] [ref=f2e7]
    - status [ref=f2e8]: Expense deleted.
    - generic [ref=f2e9]:
      - generic [ref=f2e10]:
        - text: Category
        - combobox "Category" [ref=f2e11]:
          - option "All" [selected]
          - option "Food"
          - option "Transport"
          - option "Housing"
          - option "Utilities"
          - option "Entertainment"
          - option "Health"
          - option "Shopping"
          - option "Other"
      - generic [ref=f2e12]:
        - text: Start date
        - textbox "Start date" [ref=f2e13]
      - generic [ref=f2e14]:
        - text: End date
        - textbox "End date" [ref=f2e15]
      - button "Filter" [ref=f2e16] [cursor=pointer]
      - link "Clear filters" [ref=f2e17] [cursor=pointer]:
        - /url: /
      - link "Export CSV" [ref=f2e18] [cursor=pointer]:
        - /url: /export.csv?category=&start=&end=
    - paragraph [ref=f2e19]: No expenses recorded.
```

# Test source

```ts
  1  | import { request as pwRequest, expect, type APIRequestContext } from '@playwright/test';
  2  | 
  3  | export async function waitForApp(baseURL: string, timeoutMs = 60_000): Promise<void> {
  4  |   const start = Date.now();
  5  |   const ctx = await pwRequest.newContext({ baseURL });
  6  |   let lastErr: unknown;
  7  |   while (Date.now() - start < timeoutMs) {
  8  |     try {
  9  |       const res = await ctx.get('/');
  10 |       if (res.ok()) {
  11 |         await ctx.dispose();
  12 |         return;
  13 |       }
  14 |       lastErr = new Error(`Non-OK response: ${res.status()}`);
  15 |     } catch (e) {
  16 |       lastErr = e;
  17 |     }
  18 |     await new Promise((r) => setTimeout(r, 1000));
  19 |   }
  20 |   await ctx.dispose();
  21 |   throw lastErr || new Error('Timed out waiting for app');
  22 | }
  23 | 
  24 | export async function clearAllExpensesViaUI(page: any): Promise<void> {
  25 |   await page.goto('/');
  26 |   const rows = page.locator('table tbody tr');
  27 |   const count = await rows.count();
  28 |   for (let i = 0; i < count; i++) {
  29 |     // Always delete first row (table refreshes)
  30 |     const firstRow = page.locator('table tbody tr').first();
  31 |     const editLink = firstRow.getByRole('link', { name: /delete/i });
  32 |     await editLink.click();
  33 |     await page.getByRole('button', { name: /delete/i }).click();
> 34 |     await page.waitForURL(/\/$/);
     |                ^ Error: page.waitForURL: Test timeout of 30000ms exceeded.
  35 |   }
  36 | }
  37 | 
  38 | export async function addExpense(page: any, data: { date: string; amount: string; category: string; description: string }): Promise<void> {
  39 |   await page.goto('/');
  40 |   await page.getByRole('link', { name: /add expense/i }).click();
  41 |   await page.getByLabel(/amount/i).fill(data.amount);
  42 |   await page.getByLabel(/category/i).selectOption({ label: data.category });
  43 |   await page.getByLabel(/description/i).fill(data.description);
  44 |   await page.getByLabel(/date/i).fill(data.date);
  45 |   await page.getByRole('button', { name: /save/i }).click();
  46 |   await expect(page.getByText(/expense added/i)).toBeVisible();
  47 | }
  48 | 
  49 | export async function downloadCsv(page: any): Promise<string> {
  50 |   const [download] = await Promise.all([
  51 |     page.waitForEvent('download'),
  52 |     page.getByRole('link', { name: /export csv/i }).click(),
  53 |   ]);
  54 |   return await download.text();
  55 | }
  56 | 
```