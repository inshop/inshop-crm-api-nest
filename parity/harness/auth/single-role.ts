import { query } from '../database.ts';
import { request } from '../target.ts';
import type { Login } from './login.ts';
import { roles, users } from './principals.ts';

// One statement makes a group that holds only the given role and an active
// user in that group. The user copies its password hash and language from a
// fixture user, so that user's plain password logs in. Ids come from the
// sequences because the dump has no column defaults. Every value is a bound
// parameter: $1 is the role, $2 the new username, $3 the donor username.
const insertHolder = `
  WITH g AS (
    INSERT INTO "group" (id, name, is_active, created_at, updated_at)
    VALUES (nextval('public.group_id_seq'), $1::text, true, now(), now())
    RETURNING id
  ), l AS (
    INSERT INTO group_role (group_id, role_id)
    SELECT g.id, role.id FROM g, role WHERE role.role = $1::text
  ), u AS (
    INSERT INTO "user" (id, username, password, name, email, language_id, is_active, created_at, updated_at)
    SELECT nextval('public.user_id_seq'), $2::text, password, $2::text, $2::text, language_id, true, now(), now()
    FROM "user" WHERE username = $3::text
    RETURNING id
  )
  INSERT INTO user_group (user_id, group_id) SELECT u.id, g.id FROM u, g`;

const cache = new Map<string, Promise<Login>>();

async function createAndLogin(role: string): Promise<Login> {
  const [donor] = users;
  if (!donor) throw new Error('no fixture user to copy a password from');
  const username = `parity-only-${role}`;
  await query(insertHolder, [role, username, donor.username]);
  const response = await request('/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username, password: donor.password }),
  });
  if (!response.ok) {
    throw new Error(`login failed with status ${String(response.status)}`);
  }
  const body = (await response.json()) as {
    token: string;
    refresh_token: string;
  };
  return { token: body.token, refreshToken: body.refresh_token };
}

/** Logs in an active user whose only group holds only `role`. */
export function loginAsOnlyRole(role: string): Promise<Login> {
  if (!roles.some((known) => known.role === role)) {
    return Promise.reject(new Error(`unknown fixture role ${role}`));
  }
  const known = cache.get(role);
  if (known) return known;
  const pending = createAndLogin(role);
  cache.set(role, pending);
  pending.catch(() => cache.delete(role));
  return pending;
}
