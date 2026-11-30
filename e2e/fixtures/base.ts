import { test as base, expect } from '@playwright/test';
import path from 'path';

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    await use(page);

    // Always take a final screenshot for evidence (small suite).
    const safeName = testInfo.title.replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '');
    const outPath = path.join(process.cwd(), '..', 'docs', 'testing', 'screenshots', `${safeName}.png`);
    await page.screenshot({ path: outPath, fullPage: true });
  },
});

export { expect };
