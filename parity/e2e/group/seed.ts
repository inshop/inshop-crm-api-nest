import { query } from '../../harness/database.ts';

/**
 * Adds groups 2 to `count` + 1 to the restored snapshot, named "Group 02", "Group 03" and so on, with
 * no roles and no users, so the admin can delete them. Every value is fixed (no clock): created and
 * updated hourly from 2024-02-01 10:00, a third of them inactive. The id sequence moves past them, so a
 * group the admin creates afterwards gets the next id.
 */
export async function seedGroups(count: number): Promise<void> {
  const last = count + 1;
  await query(
    `INSERT INTO "group" (id, name, created_at, updated_at, is_active)
     SELECT id, 'Group ' || lpad(id::text, 2, '0'),
       timestamp '2024-02-01 10:00:00' + id * interval '1 hour',
       timestamp '2024-02-01 10:00:00' + id * interval '1 hour',
       id % 3 <> 0
     FROM generate_series(2, $1::int) AS id`,
    [last],
  );
  await query(`SELECT setval('group_id_seq', $1::int)`, [last]);
}

/** Gives a group the group list and show roles (a group with roles cannot be deleted). */
export async function seedGroupRoles(groupId: number): Promise<void> {
  await query(
    `INSERT INTO group_role (group_id, role_id)
     SELECT $1::int, id FROM role WHERE role IN ('ROLE_GROUP_LIST', 'ROLE_GROUP_SHOW')`,
    [groupId],
  );
}
