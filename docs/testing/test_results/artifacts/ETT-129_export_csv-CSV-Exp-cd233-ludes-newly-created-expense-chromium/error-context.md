# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ETT-129_export_csv.spec.ts >> CSV Export >> TC-002 @ETT-129 Export CSV includes newly created expense
- Location: tests\ETT-129_export_csv.spec.ts:16:3

# Error details

```
TypeError: download.text is not a function
```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - navigation [ref=f3e2]:
    - link "Expenses" [ref=f3e3] [cursor=pointer]:
      - /url: /
    - link "Add expense" [ref=f3e4] [cursor=pointer]:
      - /url: /expenses/new
    - link "Summary" [ref=f3e5] [cursor=pointer]:
      - /url: /summary
  - main [ref=f3e6]:
    - heading "Expenses" [level=1] [ref=f3e7]
    - status [ref=f3e8]: Expense added.
    - generic [ref=f3e9]:
      - generic [ref=f3e10]:
        - text: Category
        - combobox "Category" [ref=f3e11]:
          - option "All" [selected]
          - option "Food"
          - option "Transport"
          - option "Housing"
          - option "Utilities"
          - option "Entertainment"
          - option "Health"
          - option "Shopping"
          - option "Other"
      - generic [ref=f3e12]:
        - text: Start date
        - textbox "Start date" [ref=f3e13]
      - generic [ref=f3e14]:
        - text: End date
        - textbox "End date" [ref=f3e15]
      - button "Filter" [ref=f3e16] [cursor=pointer]
      - link "Clear filters" [ref=f3e17] [cursor=pointer]:
        - /url: /
      - link "Export CSV" [active] [ref=f3e18] [cursor=pointer]:
        - /url: /export.csv?category=&start=&end=
    - table [ref=f3e20]:
      - rowgroup [ref=f3e21]:
        - row [ref=f3e22]:
          - columnheader "Amount" [ref=f3e23]
          - columnheader "Category" [ref=f3e24]
          - columnheader "Description" [ref=f3e25]
          - columnheader "Date" [ref=f3e26]
          - columnheader [ref=f3e27]
      - rowgroup [ref=f3e28]:
        - row [ref=f3e29]:
          - cell "12.34" [ref=f3e30]
          - cell "Food" [ref=f3e31]
          - cell "Lunch" [ref=f3e32]
          - cell "2026-11-05" [ref=f3e33]
          - cell [ref=f3e34]:
            - link "Edit" [ref=f3e35] [cursor=pointer]:
              - /url: /expenses/10/edit
            - link "Delete" [ref=f3e36] [cursor=pointer]:
              - /url: /expenses/10/delete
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
  34 |     await page.waitForURL(/\/$/);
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
> 54 |   return await download.text();
     |                         ^ TypeError: download.text is not a function
  55 | }
  56 | 
```