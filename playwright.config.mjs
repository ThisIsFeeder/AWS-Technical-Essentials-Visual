import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 180_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,   // the course walkers are heavy; 8 workers made them slow and flaky
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'test-results/report' }]],
  outputDir: 'test-results/artifacts',
  use: { baseURL: `http://127.0.0.1:${PORT}`, channel: process.env.PW_CHANNEL || 'chrome', trace: 'retain-on-failure' },
  webServer: { command: `"${process.execPath}" tests/tools/serve.mjs ${PORT}`, url: `http://127.0.0.1:${PORT}/`, reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});
