import { matchesGolden } from './golden.ts';
import { send } from './requests.ts';
import type { Method } from './requests.ts';
import { collectionRow, itemRow } from './resource.ts';
import type { Resource } from './resource.ts';
import { BAD_TOKEN, bearer, expiredToken } from './tokens.ts';
import { recordWrite } from './writes.ts';

export interface Endpoint {
  label: string;
  method: Method;
  /** The full path of a read; a write names the resource path and `id` instead. */
  path: string;
  /** The item id of an item request; left out for the collection. */
  id?: number;
  row: string;
  body?: unknown;
}

/** The five endpoints every resource has; `itemId` is an id that exists in the snapshot or after the seed. */
export function standardEndpoints(
  resource: Resource,
  itemId: number,
  body: unknown,
): Endpoint[] {
  const { path } = resource;
  const item = { label: 'item', id: itemId, path: `${path}/${String(itemId)}` };
  return [
    {
      label: 'collection',
      method: 'GET',
      path,
      row: collectionRow(resource, 'GET'),
    },
    {
      label: 'collection',
      method: 'POST',
      path,
      row: collectionRow(resource, 'POST'),
      body,
    },
    { ...item, method: 'GET', row: itemRow(resource, 'GET') },
    { ...item, method: 'PUT', row: itemRow(resource, 'PUT'), body },
    { ...item, method: 'DELETE', row: itemRow(resource, 'DELETE') },
  ];
}

const FAILURES: { name: string; authorization: () => string | undefined }[] = [
  { name: 'no token', authorization: () => undefined },
  { name: 'bad token', authorization: () => bearer(BAD_TOKEN) },
  { name: 'expired token', authorization: () => bearer(expiredToken()) },
];

/** Every endpoint without a token, with a malformed token and with a token that ran out before the fixed clock. */
export function defineAuth(resource: Resource, endpoints: Endpoint[]): void {
  describe(`${resource.area} auth failures`, () => {
    for (const endpoint of endpoints) {
      for (const failure of FAILURES) {
        const title = `${failure.name} ${endpoint.method} ${endpoint.label} [P:${endpoint.row}]`;
        it(title, async () => {
          const authorization = failure.authorization();
          if (endpoint.method === 'GET') {
            const response = await send(authorization, 'GET', endpoint.path);
            await matchesGolden(resource.area, title, response);
          } else {
            await recordWrite(resource, title, authorization, endpoint);
          }
        });
      }
    }
  });
}
