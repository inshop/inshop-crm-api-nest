import type { Page } from '@playwright/test';
import { openScreen } from './screen.ts';

/** Runs an action and waits for the admin to get the list from the API: the table has its rows after that. */
async function afterListLoads(
  page: Page,
  resource: string,
  action: () => Promise<void>,
): Promise<void> {
  const loaded = page.waitForResponse(
    (response) =>
      response.request().method() === 'GET' &&
      new URL(response.url()).pathname.endsWith(`/${resource}`),
  );
  await action();
  await loaded;
  await scrollBackToStart(page);
}

/**
 * Typing into a filter or clicking a heading scrolls a wide table sideways (on a phone), by an amount
 * that depends on the timing. A capture starts from the table's left edge instead.
 */
async function scrollBackToStart(page: Page): Promise<void> {
  await page.evaluate(() => {
    for (const element of document.querySelectorAll('*')) {
      element.scrollLeft = 0;
    }
  });
}

/** Opens a list screen (`/group`, resource `groups`) and waits for its first page of rows. */
export async function openList(
  page: Page,
  path: string,
  resource: string,
): Promise<void> {
  await afterListLoads(page, resource, () => openScreen(page, path));
}

/** Types into a column filter (the input named `vf__<column>`) and presses enter, which searches at once. */
export async function filterBy(
  page: Page,
  resource: string,
  column: string,
  value: string,
): Promise<void> {
  const input = page.locator(`input[name="vf__${column}"]`);
  await afterListLoads(page, resource, async () => {
    await input.fill(value);
    await input.press('Enter');
  });
}

/** Clicks a column heading: once sorts ascending, twice descending. */
export async function sortBy(
  page: Page,
  resource: string,
  heading: string,
  direction: 'asc' | 'desc',
): Promise<void> {
  const title = page.locator('.VueTables__heading', {
    hasText: new RegExp(`^${heading}$`),
  });
  for (let click = direction === 'asc' ? 1 : 2; click > 0; click -= 1) {
    await afterListLoads(page, resource, () => title.click());
  }
}

export async function goToPage(
  page: Page,
  resource: string,
  number: number,
): Promise<void> {
  const link = page
    .locator('.VuePagination__pagination-item a')
    .getByText(String(number), { exact: true })
    .first();
  await afterListLoads(page, resource, () => link.click());
}
