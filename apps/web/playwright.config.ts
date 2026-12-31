import { defineConfig, devices } from '@playwright/test';

const PORT = 48777;
const ORIGIN = `http://127.0.0.1:${PORT}`;

// The suite runs against `pnpm serve:built`: the files `cf deploy` would upload, with public/_headers, so the
// same headers (and therefore the same Content-Security-Policy) apply as in production. Build first:
// `pnpm test:e2e` from the repository root does.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: ORIGIN, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `pnpm serve:built --port ${PORT} --strictPort --host 127.0.0.1`,
    url: ORIGIN,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'ignore',
    env: { CF_SEND_TELEMETRY: 'false', CI: 'true' },
  },
});
