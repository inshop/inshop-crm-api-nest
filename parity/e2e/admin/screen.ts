import type { Page } from '@playwright/test';

const REMINDERS_ROWS = '1-10 of 20';

/**
 * The admin's layout opens a reminders dialog on every full page load (the fixtures have overdue
 * tasks). It covers the screen, so a test waits for it and closes it before it uses the screen.
 */
async function closeReminders(page: Page): Promise<void> {
  const dialog = page.locator('.v-dialog--active');
  await dialog.getByText(REMINDERS_ROWS).waitFor();
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
}

/** Opens a screen of the signed-in admin by its path and clears the reminders dialog. */
export async function openScreen(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await closeReminders(page);
}
