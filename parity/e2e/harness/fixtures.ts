import { test as base, expect } from '@playwright/test';
import { closeDatabase } from '../../harness/database.ts';
import { readParitySettings } from '../../harness/settings.ts';
import { clockInstant } from '../../harness/stack/clock.ts';
import { restoreSnapshot } from '../../harness/stack/postgres.ts';
import { captureState } from './capture.ts';

type CaptureState = (
  screen: string,
  state: string,
  rowIds: string[],
) => Promise<void>;

/** The Playwright test: every test starts from the snapshot, and its browser runs on the fixed clock. */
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
    await page.clock.setFixedTime(clockInstant(readParitySettings()));
    await use(page);
  },
  captureState: async ({ page }, use, testInfo) => {
    await use((screen, state, rowIds) =>
      captureState(page, testInfo.title, screen, state, rowIds),
    );
  },
});

export { expect };
