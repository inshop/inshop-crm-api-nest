import { databaseAfter, historyMark, matchesGolden } from './golden.ts';
import { send } from './requests.ts';
import type { Method } from './requests.ts';
import { actorFor, actorName, collectionRow, itemRow } from './resource.ts';
import type { Action, Resource } from './resource.ts';

export interface WriteCase {
  title: string;
  method: Exclude<Method, 'GET'>;
  /** The item the request names; left out for a request on the collection. */
  id?: number;
  body?: unknown;
  /** Extra request headers, such as `accept-language`. */
  headers?: Record<string, string>;
  /** Send it as the one role that grants the method instead of group Demo. */
  asRole?: boolean;
}

const ACTION: Record<Exclude<Method, 'GET'>, Action> = {
  POST: 'CREATE',
  PUT: 'UPDATE',
  PATCH: 'UPDATE',
  DELETE: 'DELETE',
};

/** The route has no PATCH: its answer is recorded under the item read row of the same path. */
function rowOf(resource: Resource, method: Method, id?: number): string {
  if (method === 'POST') {
    return collectionRow(resource, 'POST');
  }
  return itemRow(
    resource,
    method === 'PATCH' || id === undefined ? 'GET' : method,
  );
}

/** Sends a write and records the answer with the database state it left: the touched rows, the row count and the new history rows. */
export async function recordWrite(
  resource: Resource,
  title: string,
  authorization: string | undefined,
  write: {
    method: Method;
    id?: number;
    body?: unknown;
    headers?: Record<string, string>;
  },
): Promise<void> {
  const mark = await historyMark();
  const path =
    write.id === undefined
      ? resource.path
      : `${resource.path}/${String(write.id)}`;
  const response = await send(
    authorization,
    write.method,
    path,
    write.body,
    write.headers,
  );
  await matchesGolden(resource.area, title, response, {
    database: await databaseAfter(
      resource.table,
      resource.objectClass,
      mark,
      write.id,
    ),
  });
}

/** Writes in order on one snapshot; each is recorded with the database state after it. */
export function defineWrites(resource: Resource, cases: WriteCase[]): void {
  describe(`${resource.area} writes`, () => {
    for (const write of cases) {
      const action = write.asRole === true ? ACTION[write.method] : undefined;
      const who = actorName(resource, action);
      const row = rowOf(resource, write.method, write.id);
      const title = `${write.title} as ${who} [P:${row}]`;
      it(title, async () => {
        const actor = await actorFor(resource, action);
        await recordWrite(resource, title, actor.authorization, write);
      });
    }
  });
}
