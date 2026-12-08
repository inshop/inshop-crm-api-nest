import { defineConfig } from '@playwright/test';
import { readParitySettings } from './parity/harness/settings.ts';
import { adminBaseUrl } from './parity/harness/target.ts';

const settings = readParitySettings();

export default defineConfig({
  testDir: 'parity/e2e',
  testMatch: '**/*.e2e.ts',
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: 'list',
  globalSetup: './parity/e2e/harness/global-setup.ts',
  globalTeardown: './parity/harness/stack/suite-teardown.ts',
  snapshotPathTemplate: `${settings.goldenDir}/e2e/{arg}{ext}`,
  updateSnapshots: settings.mode === 'record' ? 'all' : 'none',
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: settings.screenshotTolerance,
      animations: 'disabled',
      caret: 'hide',
    },
  },
  use: {
    baseURL: adminBaseUrl(settings),
    locale: 'en-US',
    timezoneId: 'UTC',
    reducedMotion: 'reduce',
  },
  projects: [
    {
      name: 'desktop',
      use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'phone',
      use: { browserName: 'chromium', viewport: { width: 390, height: 844 } },
    },
  ],
});
