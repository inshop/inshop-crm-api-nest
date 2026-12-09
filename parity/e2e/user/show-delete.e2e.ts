import type { Page } from '@playwright/test';
import { rowIds } from '../../harness/golden/rows.ts';
import { pressDelete } from '../admin/remove.ts';
import { openScreen } from '../admin/screen.ts';
import { expect, test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { seedUserWithoutGroup } from './seed.ts';

const SCREEN = 'user';
const QUESTION = 'Are you sure you want to delete this item?';

/** Opens the show page of the added user 2, once its name is drawn. */
async function openShow(page: Page): Promise<void> {
  await seedUserWithoutGroup();
  await openScreen(page, '/user/2/show');
  await expect(page.getByRole('heading', { name: 'User 02' })).toBeVisible();
}

test.describe('user screen show and delete', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:user:show] detail view', async ({ page, captureState }) => {
    await openShow(page);
    await captureState(SCREEN, 'show', rowIds(test.info().title));
  });

  test('[P:screen:user:delete-confirm] cancelled from show', async ({
    page,
    captureState,
  }) => {
    await openShow(page);
    expect(await pressDelete(page, 'dismiss')).toBe(QUESTION);
    await captureState(SCREEN, 'delete-cancelled', rowIds(test.info().title));
  });

  test('[P:screen:user:delete-confirm] confirmed from show', async ({
    page,
    captureState,
  }) => {
    await openShow(page);
    const gone = page.waitForURL((url) => url.pathname === '/user');
    expect(await pressDelete(page, 'accept')).toBe(QUESTION);
    await gone;
    await expect(page.getByText('One record')).toBeVisible();
    await captureState(
      SCREEN,
      'delete-confirmed-show',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:delete-confirm] confirmed from edit', async ({
    page,
    captureState,
  }) => {
    await seedUserWithoutGroup();
    await openScreen(page, '/user/2/update');
    await expect(
      page.getByRole('heading', { name: 'Edit user "User 02"' }),
    ).toBeVisible();
    const gone = page.waitForURL((url) => url.pathname === '/user');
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
