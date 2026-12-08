import {
  loginAsGroup,
  loginAsRole,
  loginAsUser,
} from '../../harness/auth/login.ts';
import { groups, roles, users } from '../../harness/auth/principals.ts';

describe('logins on the target', () => {
  it.each(users.map((user) => user.username))('user %s', async (name) => {
    expect((await loginAsUser(name)).token).not.toBe('');
  });

  it.each(groups.map((group) => group.name))('group %s', async (name) => {
    expect((await loginAsGroup(name)).token).not.toBe('');
  });

  it.each(roles.map((role) => role.role))('role %s', async (name) => {
    expect((await loginAsRole(name)).token).not.toBe('');
  });
});
