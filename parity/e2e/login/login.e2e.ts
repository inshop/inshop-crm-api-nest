import { rowIds } from '../../harness/golden/rows.ts';
import { expect, test } from '../harness/fixtures.ts';
import {
  fillSignIn,
  signInAsGroup,
  signOut,
  submitSignIn,
} from '../harness/login.ts';

const SCREEN = 'login';
const REFUSED = 'Username or password is incorrect';

test.describe('login screen', () => {
  test('[P:screen:login:form] empty sign-in form', async ({
    page,
    captureState,
  }) => {
    await page.goto('/');
    await expect(page.locator('input[name="login"]')).toBeVisible();
    await captureState(SCREEN, 'empty', rowIds(test.info().title));
  });

  test('[P:screen:login:errors] validation errors', async ({
    page,
    captureState,
  }) => {
    await fillSignIn(page, { username: '', password: '' });
    await submitSignIn(page);
    await page.getByText(REFUSED).first().waitFor();
    await captureState(SCREEN, 'validation-errors', rowIds(test.info().title));
  });

  test('[P:screen:login:errors] wrong password', async ({
    page,
    captureState,
  }) => {
    await fillSignIn(page, { username: 'demo', password: 'wrong' });
    await submitSignIn(page);
    await page.getByText(REFUSED).first().waitFor();
    await captureState(SCREEN, 'wrong-password', rowIds(test.info().title));
  });

  test('[P:screen:login:success] signed in', async ({ page, captureState }) => {
    await signInAsGroup(page, 'Demo');
    // The dashboard fills in after its own requests; the deadline reminder's table footer is the last part.
    await page.getByText('1-10 of 20').waitFor();
    await captureState(SCREEN, 'success', rowIds(test.info().title));
  });

  test('[P:screen:login:redirect] logout', async ({ page, captureState }) => {
    await signInAsGroup(page, 'Demo');
    await signOut(page);
    await page.goto('/dashboard');
    await expect(page).toHaveURL((url) => url.pathname === '/');
    await page.locator('input[name="login"]').waitFor();
    await captureState(SCREEN, 'logout', rowIds(test.info().title));
  });
});
