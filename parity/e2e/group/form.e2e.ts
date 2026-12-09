import type { Page } from '@playwright/test';
import { rowIds } from '../../harness/golden/rows.ts';
import { fieldInput, submitForm } from '../admin/form.ts';
import { openScreen } from '../admin/screen.ts';
import { expect, test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { seedGroupRoles, seedGroups } from './seed.ts';

const SCREEN = 'group';

/** Ticks or unticks one role checkbox, which sits in the card of its module. */
async function toggleRole(
  page: Page,
  module: string,
  role: string,
): Promise<void> {
  const card = page.locator('.v-sheet--outlined', {
    has: page.locator('.v-toolbar__title', {
      hasText: new RegExp(`^\\s*${module}\\s*$`),
    }),
  });
  await card
    .locator('label', { hasText: new RegExp(`^${role}$`, 'i') })
    .click();
}

/** Opens the create or edit form once its module cards (the role checkboxes) are drawn. */
async function openForm(page: Page, path: string): Promise<void> {
  await openScreen(page, path);
  await page.locator('.v-sheet--outlined').first().waitFor();
}

async function openEditForm(page: Page): Promise<void> {
  await seedGroups(1);
  await seedGroupRoles(2);
  await openForm(page, '/group/2/update');
  await expect(fieldInput(page, 'Name')).toHaveValue('Group 02');
}

async function savedAs(page: Page, name: string): Promise<void> {
  await page.waitForURL('**/show');
  await expect(page.getByRole('heading', { name })).toBeVisible();
}

test.describe('group screen form', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:group:create-errors] name blank', async ({
    page,
    captureState,
  }) => {
    await openForm(page, '/group/create');
    await submitForm(page);
    await expect(
      page.getByText('This value should not be blank.').first(),
    ).toBeVisible();
    await captureState(
      SCREEN,
      'create-error-name-blank',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:group:create-errors] name already taken', async ({
    page,
    captureState,
  }) => {
    await openForm(page, '/group/create');
    await fieldInput(page, 'Name').fill('Demo');
    await submitForm(page);
    await expect(page.getByText('Internal Server Error')).toBeVisible();
    await captureState(
      SCREEN,
      'create-error-name-taken',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:group:create-success] saved with roles', async ({
    page,
    captureState,
  }) => {
    await openForm(page, '/group/create');
    await fieldInput(page, 'Name').fill('Support');
    await toggleRole(page, 'Group', 'list');
    await toggleRole(page, 'Group', 'show');
    await submitForm(page);
    await savedAs(page, 'Support');
    await captureState(SCREEN, 'create-success', rowIds(test.info().title));
  });

  test('[P:screen:group:edit-errors] form loaded', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await captureState(SCREEN, 'edit-form', rowIds(test.info().title));
  });

  test('[P:screen:group:edit-errors] name blank', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Name').fill('');
    await submitForm(page);
    await expect(
      page.getByText('This value should not be blank.').first(),
    ).toBeVisible();
    await captureState(
      SCREEN,
      'edit-error-name-blank',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:group:edit-errors] name already taken', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Name').fill('Demo');
    await submitForm(page);
    await expect(page.getByText('Internal Server Error')).toBeVisible();
    await captureState(
      SCREEN,
      'edit-error-name-taken',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:group:edit-success] saved with changed roles', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Name').fill('Group 02 renamed');
    await toggleRole(page, 'Group', 'list');
    await toggleRole(page, 'Task', 'show');
    await submitForm(page);
    await savedAs(page, 'Group 02 renamed');
    await captureState(SCREEN, 'edit-success', rowIds(test.info().title));
  });
});
