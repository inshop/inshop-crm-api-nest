import { query } from '../../harness/database.ts';
import { dateFilters, defineReads, sortQueries } from '../project/reads.ts';
import { users } from './resource.ts';

const CLOCK = '2024-01-15T10:00:00+00:00';

// Demo (id 1) holds every role, so the role logins insert no user. The seed
// adds four users in group Demo, with other languages and other dates, so
// pagination, filters and sorts have rows to tell apart: the collection holds 5.
const SEEDED = [
  ['alice@example.com', 'Alice Adams', 2, '2024-01-10 09:00:00'],
  ['bob@example.com', 'Bob Brown', 3, '2024-01-20 09:00:00'],
  ['carol@example.com', 'Carol Clark', 4, '2024-01-15 10:00:00'],
  ['dave@example.com', 'Dave Dunn', 1, '2024-02-01 09:00:00'],
] as const;

async function seed(): Promise<void> {
  for (const [email, name, language, createdAt] of SEEDED) {
    await query(
      `WITH u AS (
         INSERT INTO "user" (id, username, password, name, email, language_id, is_active, created_at, updated_at)
         SELECT nextval('public.user_id_seq'), $1::text, password, $2::text, $1::text, $3::int, true, $4::timestamp, $4::timestamp
         FROM "user" WHERE id = 1 RETURNING id
       )
       INSERT INTO user_group (user_id, group_id) SELECT id, 1 FROM u`,
      [email, name, language, createdAt],
    );
  }
}

defineReads(users, {
  total: 5,
  pageSize: 2,
  itemId: 1,
  seed,
  filters: [
    'id=1',
    'id[]=1&id[]=2',
    'name=Roxanne',
    'name=a',
    'email=example',
    'email=bob',
    'groups.name=Demo',
    'groups.name=nothing',
    ...dateFilters('createdAt', CLOCK),
    ...dateFilters('updatedAt', CLOCK),
  ],
  sorts: sortQueries([
    'id',
    'name',
    'email',
    'groups.name',
    'createdAt',
    'updatedAt',
  ]),
  combined: 'name=a&email=example&order[email]=desc',
});
