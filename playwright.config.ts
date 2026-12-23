import { defineConfig, devices } from '@playwright/test';

const PORT = 4329;
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: `http://localhost:${PORT}`, ...devices['Desktop Chrome'], trace: 'on-first-retry' },
  webServer: { command: `node scripts/serve.mjs ${PORT}`, url: `http://localhost:${PORT}/`, reuseExistingServer: !process.env.CI },
});
