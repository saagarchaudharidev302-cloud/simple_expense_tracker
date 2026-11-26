import { test, expect } from '@playwright/test';
import { createExpense, csvHasRow, getCsv } from '../utils/app';

test.describe('ETT-129 CSV export', () => {
  test('TC-004 @ETT-129 download CSV with header row', async ({ request }) => {
    const { resp, body } = await getCsv(request, '/export.csv');
    expect(resp.status()).toBe(200);
    expect(resp.headers()['content-type'] || '').toContain('text/csv');

    const firstLine = body.split(/\r?\n/).filter(Boolean)[0];
    // App exports: date,category,description,amount
    expect(firstLine).toBe('date,category,description,amount');
  });

  test('TC-005 @ETT-129 export includes newly created expense', async ({ page, request }) => {
    await createExpense(page, { date: '2026-11-01', amount: '12.34', category: 'Food', description: 'Lunch' });

    const { body } = await getCsv(request, '/export.csv');
    expect(csvHasRow(body, ['2026-11-01', 'Food', 'Lunch', '12.34'])).toBeTruthy();
  });

  test('TC-006 @ETT-129 export respects category filter', async ({ page, request }) => {
    await createExpense(page, { date: '2026-11-02', amount: '10.00', category: 'Food', description: 'Snack' });
    await createExpense(page, { date: '2026-11-02', amount: '20.00', category: 'Travel', description: 'Taxi' });

    const { body } = await getCsv(request, '/export.csv?category=Food');
    expect(body).toContain('Food');
    expect(body).not.toContain('Travel');
  });

  test('TC-007 @ETT-129 export escapes commas and quotes in description', async ({ page, request }) => {
    await createExpense(page, {
      date: '2026-11-03',
      amount: '1.23',
      category: 'Misc',
      description: 'He said, "hello"',
    });

    const { body } = await getCsv(request, '/export.csv');

    // Expect RFC4180 escaping for quotes inside a quoted field.
    expect(body).toContain('"He said, ""hello"""');
  });
});
