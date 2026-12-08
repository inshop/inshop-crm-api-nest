import { test as base, expect } from '@playwright/test';
import { closeDatabase } from '../../harness/database.ts';
import { readParitySettings } from '../../harness/settings.ts';
import { adminBaseUrl } from '../../harness/target.ts';
import { clockInstant } from '../../harness/stack/clock.ts';
import { restoreSnapshot } from '../../harness/stack/postgres.ts';
import { captureState } from './capture.ts';

type CaptureState = (
  screen: string,
  state: string,
  rowIds: string[],
) => Promise<void>;

/**
 * The Playwright test: every test starts from the snapshot, and its browser runs on the fixed clock
 * and talks to the admin only (the admin's web font comes from the network, so a screenshot would
 * differ between a machine with a network and one without).
 */
export const test = base.extend<{
  snapshot: undefined;
  captureState: CaptureState;
}>({
  snapshot: [
    // Playwright reads the fixtures a test needs from this destructuring pattern.
    async ({}, use) => {
      await closeDatabase();
      await restoreSnapshot(readParitySettings());
      await use(undefined);
      await closeDatabase();
    },
    { auto: true },
  ],
  page: async ({ page }, use) => {
    const settings = readParitySettings();
    const adminOrigin = new URL(adminBaseUrl(settings)).origin;
    await page.route(
      (url) => url.origin !== adminOrigin,
      (route) => route.abort(),
    );
    await page.clock.setFixedTime(clockInstant(settings));
    await use(page);
  },
  captureState: async ({ page }, use, testInfo) => {
    await use((screen, state, rowIds) =>
      captureState(page, testInfo.title, screen, state, rowIds),
    );
  },
});

export { expect };
