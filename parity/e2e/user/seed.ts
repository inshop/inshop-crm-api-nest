import { query } from '../../harness/database.ts';

const SUPPORT_GROUP = 2;

/**
 * Adds users 2 to `count` + 1 and the group "Support" (no roles) to the restored snapshot. Every value
 * is fixed (no clock): the user number is in the name and the email, the language runs over the first
 * three, a quarter of the users are inactive, odd numbers are in Support and even ones in Demo, and the
 * password hash is the one of the fixture user. The id sequences move past the new rows.
 */
export async function seedUsers(count: number): Promise<void> {
  const last = count + 1;
  await query(
    `INSERT INTO "group" (id, name, created_at, updated_at, is_active)
     VALUES ($1, 'Support', timestamp '2024-01-16 10:00:00', timestamp '2024-01-16 10:00:00', true)`,
    [SUPPORT_GROUP],
  );
  await query(`SELECT setval('group_id_seq', $1::int)`, [SUPPORT_GROUP]);
  await query(
    `INSERT INTO "user" (id, language_id, username, password, name, email, created_at, updated_at, is_active)
     SELECT id, id % 3 + 1, 'user' || lpad(id::text, 2, '0') || '@example.com',
       (SELECT password FROM "user" WHERE id = 1),
       'User ' || lpad(id::text, 2, '0'), 'user' || lpad(id::text, 2, '0') || '@example.com',
       timestamp '2024-02-01 10:00:00' + id * interval '1 hour',
       timestamp '2024-02-01 10:00:00' + id * interval '1 hour',
       id % 4 <> 0
     FROM generate_series(2, $1::int) AS id`,
    [last],
  );
  await query(
    `INSERT INTO user_group (user_id, group_id)
     SELECT id, CASE WHEN id % 2 = 1 THEN $2::int ELSE 1 END
     FROM generate_series(2, $1::int) AS id`,
    [last, SUPPORT_GROUP],
  );
  await query(`SELECT setval('user_id_seq', $1::int)`, [last]);
}

/**
 * The fixtures have no Language module, so the language dropdown of the user form lists nothing and
 * no user can be saved. This gives the Demo group the right to list languages.
 */
export async function grantLanguageList(): Promise<void> {
  await query(
    `INSERT INTO module (id, name, created_at, updated_at, is_active)
     VALUES (20, 'Language', timestamp '2024-01-15 10:00:00', timestamp '2024-01-15 10:00:00', true)`,
  );
  await query(
    `WITH role_created AS (
       INSERT INTO role (id, module_id, name, role, created_at, updated_at, is_active)
       VALUES (92, 20, 'List', 'ROLE_LANGUAGE_LIST', timestamp '2024-01-15 10:00:00', timestamp '2024-01-15 10:00:00', true)
       RETURNING id)
     INSERT INTO group_role (group_id, role_id) SELECT 1, id FROM role_created`,
  );
  await query(`SELECT setval('role_id_seq', 92)`);
}

/** Adds user 2 with no group: the legacy API cannot delete a user that is in a group (it answers 500). */
export async function seedUserWithoutGroup(): Promise<void> {
  await seedUsers(1);
  await query('DELETE FROM user_group WHERE user_id = 2');
}
