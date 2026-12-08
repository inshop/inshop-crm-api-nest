import { query } from '../database.ts';
import { userHoldingGroup, userHoldingRole, users } from './principals.ts';

export interface Credentials {
  username: string;
  password: string;
}

const granted = new Map<string, Promise<Credentials>>();

// The new user copies its password hash and language from a fixture user, so
// the plain password of that user logs in. Every value is a bound parameter:
// $1 is the new username, $2 the donor username, $3 the group or role name.
const insertUser = `
  u AS (
    INSERT INTO "user" (username, password, name, email, language_id, is_active, created_at, updated_at)
    SELECT $1::text, password, $1::text, $1::text, language_id, true, now(), now()
    FROM "user" WHERE username = $2::text
    RETURNING id
  )
  INSERT INTO user_group (user_id, group_id) SELECT u.id, g.id FROM u, g`;

const groupSql = `WITH g AS (SELECT id FROM "group" WHERE name = $3::text), ${insertUser}`;

const roleSql = `WITH g AS (
    INSERT INTO "group" (name, is_active, created_at, updated_at)
    VALUES ($1::text, true, now(), now()) RETURNING id
  ), l AS (
    INSERT INTO group_role (group_id, role_id)
    SELECT g.id, role.id FROM g, role WHERE role.role = $3::text
  ), ${insertUser}`;

function insertHolder(
  kind: 'group' | 'role',
  name: string,
): Promise<Credentials> {
  const [donor] = users;
  if (!donor) throw new Error('no fixture user to copy a password from');
  const username = `parity-${kind}-${name}`;
  const sql = kind === 'group' ? groupSql : roleSql;
  return query(sql, [username, donor.username, name]).then(() => ({
    username,
    password: donor.password,
  }));
}

function grant(
  kind: 'group' | 'role',
  name: string,
  holder: Credentials | undefined,
): Promise<Credentials> {
  if (holder) return Promise.resolve(holder);
  const key = `${kind}:${name}`;
  const known = granted.get(key);
  if (known) return known;
  const created = insertHolder(kind, name);
  granted.set(key, created);
  created.catch(() => granted.delete(key));
  return created;
}

export function credentialsForGroup(name: string): Promise<Credentials> {
  return grant('group', name, userHoldingGroup(name));
}

export function credentialsForRole(role: string): Promise<Credentials> {
  return grant('role', role, userHoldingRole(role));
}
