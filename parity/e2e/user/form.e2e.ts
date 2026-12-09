import type { Page } from '@playwright/test';
import { rowIds } from '../../harness/golden/rows.ts';
import { fieldInput, pickOptions, submitForm } from '../admin/form.ts';
import { openScreen } from '../admin/screen.ts';
import { expect, test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { grantLanguageList, seedUsers } from './seed.ts';

const SCREEN = 'user';
// A fixture password: the admin hides it in the form and no capture holds it.
const PASSWORD = 'fixture-password-1';

async function openCreateForm(page: Page): Promise<void> {
  await openScreen(page, '/user/create');
  await expect(fieldInput(page, 'Name')).toBeVisible();
}

async function openEditForm(page: Page): Promise<void> {
  await seedUsers(1);
  await openScreen(page, '/user/2/update');
  await expect(fieldInput(page, 'Name')).toHaveValue('User 02');
}

async function savedAs(page: Page, name: string): Promise<void> {
  await page.waitForURL('**/show');
  await expect(page.getByRole('heading', { name })).toBeVisible();
}

async function expectError(page: Page, message: string): Promise<void> {
  await expect(page.getByText(message).first()).toBeVisible();
}

test.describe('user screen form', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:user:create-errors] every field blank', async ({
    page,
    captureState,
  }) => {
    await openCreateForm(page);
    await submitForm(page);
    await expectError(page, 'This value should not be blank.');
    await captureState(SCREEN, 'create-error-blank', rowIds(test.info().title));
  });

  test('[P:screen:user:create-errors] email invalid', async ({
    page,
    captureState,
  }) => {
    await openCreateForm(page);
    await fieldInput(page, 'Name').fill('New User');
    await fieldInput(page, 'Email').fill('not-an-email');
    await fieldInput(page, 'Password').fill(PASSWORD);
    await submitForm(page);
    await expectError(page, 'This value is not a valid email address.');
    await captureState(
      SCREEN,
      'create-error-email-invalid',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:create-errors] email already taken', async ({
    page,
    captureState,
  }) => {
    await openCreateForm(page);
    await fieldInput(page, 'Name').fill('New User');
    await fieldInput(page, 'Email').fill('demo');
    await fieldInput(page, 'Password').fill(PASSWORD);
    await submitForm(page);
    await expectError(page, 'This value is already used.');
    await captureState(
      SCREEN,
      'create-error-email-taken',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:create-success] saved with group and password', async ({
    page,
    captureState,
  }) => {
    await grantLanguageList();
    await openCreateForm(page);
    await fieldInput(page, 'Name').fill('New User');
    await fieldInput(page, 'Email').fill('new.user@example.com');
    await fieldInput(page, 'Password').fill(PASSWORD);
    await pickOptions(page, 'Groups', ['Demo']);
    await pickOptions(page, 'Language', ['German']);
    await submitForm(page);
    await savedAs(page, 'New User');
    await captureState(SCREEN, 'create-success', rowIds(test.info().title));
  });

  test('[P:screen:user:edit-errors] form loaded', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await captureState(SCREEN, 'edit-form', rowIds(test.info().title));
  });

  test('[P:screen:user:edit-errors] name blank', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Name').fill('');
    await submitForm(page);
    await expectError(page, 'This value should not be blank.');
    await captureState(
      SCREEN,
      'edit-error-name-blank',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:edit-errors] email invalid', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Email').fill('not-an-email');
    await submitForm(page);
    await expectError(page, 'This value is not a valid email address.');
    await captureState(
      SCREEN,
      'edit-error-email-invalid',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:edit-errors] email already taken', async ({
    page,
    captureState,
  }) => {
    await openEditForm(page);
    await fieldInput(page, 'Email').fill('demo');
    await submitForm(page);
    await expectError(page, 'This value is already used.');
    await captureState(
      SCREEN,
      'edit-error-email-taken',
      rowIds(test.info().title),
    );
  });

  test('[P:screen:user:edit-success] saved with changed group and password', async ({
    page,
    captureState,
  }) => {
    await grantLanguageList();
    await openEditForm(page);
    await fieldInput(page, 'Name').fill('User 02 renamed');
    await fieldInput(page, 'Password').fill(PASSWORD);
    await pickOptions(page, 'Groups', ['Support']);
    await pickOptions(page, 'Language', ['Polish']);
    await submitForm(page);
    await savedAs(page, 'User 02 renamed');
    await captureState(SCREEN, 'edit-success', rowIds(test.info().title));
  });
});
