import { query } from '../../harness/database.ts';
import type { Json } from '../../harness/normalise/core.ts';

/** The highest history id now; rows written after it belong to the next request. */
export async function historyMark(): Promise<number> {
  const rows = (await query(
    'SELECT COALESCE(MAX(id), 0)::int AS mark FROM history',
  )) as { mark: number }[];
  return rows[0]?.mark ?? 0;
}

/** The rows of the named tables and the history rows written after the mark. Table names come from constants in the tests. */
export async function databaseState(
  tables: readonly string[],
  mark: number,
): Promise<Json> {
  const state: { [key: string]: Json } = {};
  for (const table of tables) {
    const rows = (await query(
      `SELECT row_to_json(t) AS row FROM ${table} t ORDER BY id`,
    )) as { row: Json }[];
    state[table] = rows.map((entry) => entry.row);
  }
  const history = (await query(
    'SELECT row_to_json(t) AS row FROM history t WHERE id > $1 ORDER BY id',
    [mark],
  )) as { row: Json }[];
  state.history = history.map((entry) => entry.row);
  return state;
}
