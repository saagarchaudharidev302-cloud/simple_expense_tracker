import { test, expect } from '../fixtures/base';

test.describe('ETT-127 Local-only host validation', () => {
  test('TC-ETT-127-001 @ETT-127 allow localhost with any port', async ({ request, baseURL }) => {
    const resp = await request.get(baseURL || '/', {
      headers: {
        Host: 'localhost:9999',
      },
    });
    expect(resp.status()).toBe(200);
  });

  test('TC-ETT-127-002 @ETT-127 allow 127.0.0.1 with any port', async ({ request, baseURL }) => {
    const resp = await request.get(baseURL || '/', {
      headers: {
        Host: '127.0.0.1:1234',
      },
    });
    expect(resp.status()).toBe(200);
  });

  test('TC-ETT-127-003 @ETT-127 reject non-local host', async ({ request, baseURL }) => {
    const resp = await request.get(baseURL || '/', {
      headers: {
        Host: 'example.com',
      },
    });
    expect(resp.status()).toBe(400);
  });
});
