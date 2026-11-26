import { request as pwRequest, expect, type APIRequestContext } from '@playwright/test';

export async function waitForApp(baseURL: string, timeoutMs = 60_000): Promise<void> {
  const start = Date.now();
  const ctx = await pwRequest.newContext({ baseURL });
  let lastErr: unknown;
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await ctx.get('/');
      if (res.ok()) {
        await ctx.dispose();
        return;
      }
      lastErr = new Error(`Non-OK response: ${res.status()}`);
    } catch (e) {
      lastErr = e;
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  await ctx.dispose();
  throw lastErr || new Error('Timed out waiting for app');
}

export async function clearAllExpensesViaUI(page: any): Promise<void> {
  await page.goto('/');
  const rows = page.locator('table tbody tr');
  const count = await rows.count();
  for (let i = 0; i < count; i++) {
    // Always delete first row (table refreshes)
    const firstRow = page.locator('table tbody tr').first();
    const editLink = firstRow.getByRole('link', { name: /delete/i });
    await editLink.click();
    await page.getByRole('button', { name: /delete/i }).click();
    await page.waitForURL(/\/$/);
  }
}

export async function addExpense(page: any, data: { date: string; amount: string; category: string; description: string }): Promise<void> {
  await page.goto('/');
  await page.getByRole('link', { name: /add expense/i }).click();
  await page.getByLabel(/amount/i).fill(data.amount);
  await page.getByLabel(/category/i).selectOption({ label: data.category });
  await page.getByLabel(/description/i).fill(data.description);
  await page.getByLabel(/date/i).fill(data.date);
  await page.getByRole('button', { name: /save/i }).click();
  await expect(page.getByText(/expense added/i)).toBeVisible();
}

export async function downloadCsv(page: any): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: /export csv/i }).click(),
  ]);
  return await download.text();
}
