import type { Locator, Page } from '@playwright/test';

/** The input of a form field, found by its label text. */
export function fieldInput(page: Page, label: string): Locator {
  return page
    .locator('form .v-input')
    .filter({
      has: page.locator('label', { hasText: new RegExp(`^${label}$`) }),
    })
    .locator('input');
}

/** A dropdown field of a form, found by its label text. */
function fieldSelect(page: Page, label: string): Locator {
  return page.locator('form .v-select').filter({
    has: page.locator('label', { hasText: new RegExp(`^${label}$`) }),
  });
}

/** Picks options of a dropdown field by their text; a multiple dropdown keeps its list open until escape. */
export async function pickOptions(
  page: Page,
  label: string,
  options: string[],
): Promise<void> {
  await fieldSelect(page, label).click();
  for (const option of options) {
    await page
      .locator('.v-menu__content.menuable__content__active .v-list-item')
      .filter({ hasText: new RegExp(`^\\s*${option}\\s*$`) })
      .click();
  }
  await page.keyboard.press('Escape');
}

/** Presses the submit button and waits for the API's answer to the save, whatever it is. */
export async function submitForm(page: Page): Promise<void> {
  const answered = page.waitForResponse(
    (response) =>
      ['POST', 'PUT', 'PATCH'].includes(response.request().method()) &&
      new URL(response.url()).pathname.includes('/api/'),
  );
  await page.getByRole('button', { name: 'Submit' }).click();
  await answered;
}
