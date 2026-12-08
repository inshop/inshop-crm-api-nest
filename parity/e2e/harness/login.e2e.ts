import { groups, roles } from '../../harness/auth/principals.ts';
import { expect, test } from './fixtures.ts';
import { signInAsGroup, signInAsRole, signOut } from './login.ts';

test.describe('browser logins', () => {
  for (const group of groups) {
    test(`group ${group.name} reaches the dashboard`, async ({ page }) => {
      await signInAsGroup(page, group.name);
      await expect(page).toHaveURL(/\/dashboard$/);
    });
  }

  test('a role reaches the dashboard', async ({ page }) => {
    const [first] = roles;
    if (!first) throw new Error('no fixture role');
    await signInAsRole(page, first.role);
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('signing out returns to the sign-in form', async ({ page }) => {
    await signInAsGroup(page, 'Demo');
    await signOut(page);
    await expect(page.locator('input[name="login"]')).toBeVisible();
  });
});
