import { test, expect, request as pwRequest } from '@playwright/test';

test.describe('Host validation (local-only)', () => {
  test('TC-009 @ETT-127 Host localhost:anyport is allowed', async ({ baseURL }) => {
    const ctx = await pwRequest.newContext({ baseURL });
    const res = await ctx.get('/', { headers: { Host: 'localhost:1234' } });
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test('TC-010 @ETT-127 Host 127.0.0.1:anyport is allowed', async ({ baseURL }) => {
    const ctx = await pwRequest.newContext({ baseURL });
    const res = await ctx.get('/', { headers: { Host: '127.0.0.1:9999' } });
    expect(res.status()).toBe(200);
    await ctx.dispose();
  });

  test('TC-011 @ETT-127 Non-local Host is rejected', async ({ baseURL }) => {
    const ctx = await pwRequest.newContext({ baseURL });
    const res = await ctx.get('/', { headers: { Host: 'example.com' } });
    expect(res.status()).toBe(400);
    await ctx.dispose();
  });
});
