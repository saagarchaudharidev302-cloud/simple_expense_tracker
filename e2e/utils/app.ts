import { expect, Locator, Page, APIRequestContext } from '@playwright/test';

function firstVisible(locator: Locator): Locator {
  return locator.filter({ has: locator.page().locator(':visible') }).first();
}

export async function createExpense(
  page: Page,
  expense: { date: string; amount: string; category: string; description: string }
) {
  await page.goto('/');

  // The list page contains filter inputs (start/end date) and the add form.
  // Use more specific locators to target the add form.
  const dateInput = page.locator('form').filter({ has: page.locator('input[name="expense_date"]') }).locator('input[name="expense_date"]');
  const amountInput = page.locator('input[name="amount"]').first();
  const categoryInput = page.locator('input[name="category"]').first();
  const descriptionInput = page.locator('input[name="description"]').first();

  await dateInput.fill(expense.date);
  await amountInput.fill(expense.amount);
  await categoryInput.fill(expense.category);
  await descriptionInput.fill(expense.description);

  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.getByRole('button', { name: /add expense/i }).click(),
  ]);

  await expect(page.getByText(expense.description, { exact: false })).toBeVisible();
}

export async function getCsv(request: APIRequestContext, url: string) {
  const resp = await request.get(url);
  const body = await resp.text();
  return { resp, body };
}

export function csvHasRow(csvText: string, cells: string[]) {
  const lines = csvText.split(/\r?\n/).filter(Boolean);
  return lines.some((line) => {
    let idx = 0;
    for (const cell of cells) {
      const found = line.indexOf(cell, idx);
      if (found === -1) return false;
      idx = found + cell.length;
    }
    return true;
  });
}
