import type { Page } from '@playwright/test';
import {
  credentialsForGroup,
  credentialsForRole,
} from '../../harness/auth/grant.ts';
import type { Credentials } from '../../harness/auth/grant.ts';

/** Opens the sign-in form and types the credentials into it. */
export async function fillSignIn(
  page: Page,
  credentials: Credentials,
): Promise<void> {
  await page.goto('/');
  await page.locator('input[name="login"]').fill(credentials.username);
  await page.locator('input[name="password"]').fill(credentials.password);
}

export async function submitSignIn(page: Page): Promise<void> {
  await page.locator('button[type="submit"]').click();
}

/** Signs in through the form of the legacy admin and waits for the dashboard. */
async function signIn(page: Page, credentials: Credentials): Promise<void> {
  await fillSignIn(page, credentials);
  await submitSignIn(page);
  await page.waitForURL('**/dashboard');
}

export async function signInAsGroup(page: Page, name: string): Promise<void> {
  await signIn(page, await credentialsForGroup(name));
}

export async function signInAsRole(page: Page, role: string): Promise<void> {
  await signIn(page, await credentialsForRole(role));
}

/** Uses the power button of the dashboard's app bar and waits for the sign-in form. */
export async function signOut(page: Page): Promise<void> {
  await page.locator('button:has(.mdi-power)').click();
  await page.waitForURL((url) => url.pathname === '/');
}
