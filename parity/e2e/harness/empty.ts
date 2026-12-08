import { query } from '../../harness/database.ts';

const TABLE_NAME = /^[a-z_][a-z0-9_]*$/;

/** Puts a resource into an empty state: SQL on the target's database, undone by the next snapshot restore. */
export async function emptyResource(table: string): Promise<void> {
  if (!TABLE_NAME.test(table)) {
    throw new Error(`Not a table name: ${table}`);
  }
  await query(`TRUNCATE TABLE "${table}" RESTART IDENTITY CASCADE`);
}
