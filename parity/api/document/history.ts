import { query } from '../../harness/database.ts';
import type { Json } from '../../harness/normalise/core.ts';

/** The id of the newest history row, 0 when there is none. */
export async function lastHistoryId(): Promise<number> {
  const [row] = (await query(
    'SELECT COALESCE(MAX(id), 0) AS id FROM history',
  )) as {
    id: number;
  }[];
  return row?.id ?? 0;
}

/** The history rows the legacy logger wrote after the given id. */
export async function historyRowsAfter(id: number): Promise<Json> {
  return (await query(
    `SELECT id, action, logged_at::text AS logged_at, object_id, object_class,
            version, data, username
     FROM history WHERE id > $1 ORDER BY id`,
    [id],
  )) as Json;
}
