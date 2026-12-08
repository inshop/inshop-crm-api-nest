import type { ListRow } from './list.ts';

type Status = 'recorded' | 'absent' | 'pending';

export interface Evaluation {
  statuses: { id: string; status: Status }[];
  errors: string[];
}

export interface Inputs {
  rows: ListRow[];
  routes: string[];
  goldens: Map<string, string[]>;
}

function statusOf(row: ListRow, goldens: Map<string, string[]>): Status {
  if (row.absent) {
    return 'absent';
  }
  return goldens.has(row.id) ? 'recorded' : 'pending';
}

function failures({ rows, routes, goldens }: Inputs): string[] {
  const listed = new Set(rows.map((row) => row.id));
  return [
    ...routes
      .filter((id) => !listed.has(id))
      .map((id) => `route has no row: ${id}`),
    ...[...goldens]
      .filter(([id]) => !listed.has(id))
      .map(
        ([id, paths]) =>
          `golden names an id with no row: ${id} (${paths.join(', ')})`,
      ),
    ...rows
      .filter((row) => row.absent && goldens.has(row.id))
      .map(
        (row) =>
          `absent row has a golden: ${row.id} (${(goldens.get(row.id) ?? []).join(', ')})`,
      ),
  ];
}

/** Each row's status, and the failures: a route with no row, a golden id with no row, an absent row with a golden. */
export function evaluate(inputs: Inputs): Evaluation {
  return {
    statuses: inputs.rows.map((row) => ({
      id: row.id,
      status: statusOf(row, inputs.goldens),
    })),
    errors: failures(inputs),
  };
}

/** One line per row with its status, then the count per status. */
export function formatReport({ statuses }: Evaluation): string {
  const counts = { recorded: 0, absent: 0, pending: 0 };
  for (const { status } of statuses) {
    counts[status] += 1;
  }
  return [
    ...statuses.map(({ id, status }) => `${status.padEnd(8)} ${id}`),
    '',
    `recorded ${String(counts.recorded)}, absent ${String(counts.absent)}, pending ${String(counts.pending)} of ${String(statuses.length)} rows`,
  ].join('\n');
}
