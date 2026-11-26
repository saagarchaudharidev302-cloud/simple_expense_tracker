import { defineConfig, devices } from '@playwright/test';

const defaultBaseURL = process.env.BASE_URL || 'http://127.0.0.1:5000';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: '../test_results/playwright-report', open: 'never' }],
    ['json', { outputFile: '../test_results/results.json' }],
    ['junit', { outputFile: '../test_results/results.xml' }],
  ],
  outputDir: '../test_results/artifacts',
  use: {
    baseURL: defaultBaseURL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
