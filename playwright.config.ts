import { defineConfig, devices } from '@playwright/test';

// Safety guard: Playwright tests MUST NEVER point to production ERP URLs.
const erpPublicUrl = (process.env.NEXT_PUBLIC_ERP_API_BASE_URL || '').trim();
const erpServerUrl = (process.env.ERP_API_URL || '').trim();
for (const [varName, val] of [
  ['NEXT_PUBLIC_ERP_API_BASE_URL', erpPublicUrl],
  ['ERP_API_URL', erpServerUrl],
] as const) {
  if (!/^http:\/\/localhost:\d+(\/|$)/i.test(val)) {
    throw new Error(
      `SAFETY ABORT: ${varName} must be http://localhost:<port> before running Playwright tests (current value: ${JSON.stringify(val || '<unset>')}). Run "npm run test:e2e:local" or set ${varName}=http://localhost:3100.`
    );
  }
}

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
  // Automatically runs your Next.js local server before starting tests
  webServer: {
    command: 'npm run dev -- --webpack',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
    env: {
      ...process.env,
      NEXT_PUBLIC_ERP_API_BASE_URL: erpPublicUrl,
      ERP_API_URL: erpServerUrl,
    },
  },
});
