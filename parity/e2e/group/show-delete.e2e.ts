import type { Page } from '@playwright/test';
import { rowIds } from '../../harness/golden/rows.ts';
import { pressDelete } from '../admin/remove.ts';
import { openScreen } from '../admin/screen.ts';
import { expect, test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { seedGroups } from './seed.ts';

const SCREEN = 'group';
const QUESTION = 'Are you sure you want to delete this item?';

/** Opens the show page of the added group 2, once its name and roles are drawn. */
async function openShow(page: Page): Promise<void> {
  await seedGroups(1);
  await openScreen(page, '/group/2/show');
  await expect(page.getByRole('heading', { name: 'Group 02' })).toBeVisible();
}

test.describe('group screen show and delete', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:group:show] detail view', async ({ page, captureState }) => {
    await openShow(page);
    await captureState(SCREEN, 'show', rowIds(test.info().title));
  });

  test('[P:screen:group:delete-confirm] cancelled from show', async ({
    page,
    captureState,
  }) => {
    await openShow(page);
    expect(await pressDelete(page, 'dismiss')).toBe(QUESTION);
    await captureState(SCREEN, 'delete-cancelled', rowIds(test.info().title));
  });

  test('[P:screen:group:delete-confirm] confirmed from show', async ({
    page,
    captureState,
  }) => {
    await openShow(page);
    const gone = page.waitForURL((url) => url.pathname === '/group');
    expect(await pressDelete(page, 'accept')).toBe(QUESTION);
    await gone;
    await expect(page.getByText('One record')).toBeVisible();
    await captureState(
      SCREEN,
      'delete-confirmed-show',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:group:delete-confirm] confirmed from edit', async ({
    page,
    captureState,
  }) => {
    await seedGroups(1);
    await openScreen(page, '/group/2/update');
    await expect(
      page.getByRole('heading', { name: 'Edit group "Group 02"' }),
    ).toBeVisible();
    const gone = page.waitForURL((url) => url.pathname === '/group');
    expect(await pressDelete(page, 'accept')).toBe(QUESTION);
    await gone;
    await expect(page.getByText('One record')).toBeVisible();
    await captureState(
      SCREEN,
      'delete-confirmed-edit',
      rowIds(test.info().title),
    );
  });
});
