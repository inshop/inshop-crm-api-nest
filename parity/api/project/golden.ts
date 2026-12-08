import { query } from '../../harness/database.ts';
import { capture } from '../../harness/golden/capture.ts';
import { checkGolden } from '../../harness/golden/check.ts';
import type { Json } from '../../harness/normalise/core.ts';

export async function matchesGolden(
  area: string,
  title: string,
  response: Response,
  extras?: Parameters<typeof capture>[1],
): Promise<void> {
  const record = await capture(response, extras);
  const { actual, expected } = await checkGolden(area, title, record);
  expect(actual).toBe(expected);
}

/** The newest history id: rows above it were written after this call. */
export async function historyMark(): Promise<number> {
  const [row] = (await query(
    'SELECT COALESCE(MAX(id), 0)::int AS mark FROM history',
  )) as { mark: number }[];
  return row?.mark ?? 0;
}

function jsonRows(rows: unknown[]): Json[] {
  return rows.map((row) => (row as { row: Json }).row);
}

/**
 * The state a write left: the rows of `table` it touched (the one with `id`, and
 * the ones the legacy logger names in a new history row), how many rows the table
 * holds, and the history rows of `objectClass` written since `mark`.
 */
export async function databaseAfter(
  table: string,
  objectClass: string,
  mark: number,
  id?: number,
): Promise<Json> {
  const [history, rows, [total]] = await Promise.all([
    query(
      'SELECT to_jsonb(h) AS row FROM history h WHERE h.object_class = $1 AND h.id > $2 ORDER BY h.id',
      [objectClass, mark],
    ),
    query(
      `SELECT to_jsonb(t) AS row FROM "${table}" t
     WHERE t.id = $1::int OR t.id::text IN (
       SELECT object_id FROM history WHERE object_class = $2 AND id > $3)
     ORDER BY t.id`,
      [id ?? null, objectClass, mark],
    ),
    query(`SELECT count(*)::int AS count FROM "${table}"`) as Promise<
      { count: number }[]
    >,
  ]);
  return {
    [table]: jsonRows(rows),
    count: total?.count ?? 0,
    history: jsonRows(history),
  };
}
