import { request } from '../../harness/target.ts';
import { matchesGolden } from './golden.ts';
import { badToken, expiredToken } from './tokens.ts';
import { recordWrite } from './writes.ts';
import type { Target } from './writes.ts';

export interface Route {
  /** The PARITY.md row of the route. */
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  body?: unknown;
  /** The rows a write would touch, recorded as unchanged. */
  target?: Target;
}

const FAILURES: { label: string; token: () => Promise<string | undefined> }[] =
  [
    { label: 'no token', token: () => Promise.resolve(undefined) },
    { label: 'a bad token', token: badToken },
    { label: 'an expired token', token: expiredToken },
  ];

async function call(
  route: Route,
  token: string | undefined,
): Promise<Response> {
  return request(route.path, {
    method: route.method,
    headers: {
      ...(route.body === undefined
        ? {}
        : { 'content-type': 'application/json' }),
      ...(token === undefined ? {} : { authorization: `Bearer ${token}` }),
    },
    ...(route.body === undefined ? {} : { body: JSON.stringify(route.body) }),
  });
}

/** One test per route and failure; a write also records that no row changed. */
export function describeAuthFailures(
  area: string,
  routes: Route[],
  prefix = '',
): void {
  for (const route of routes) {
    for (const failure of FAILURES) {
      const title = `${prefix}${route.method} ${route.path} with ${failure.label} [P:${route.id}]`;
      it(title, async () => {
        const token = await failure.token();
        if (route.method === 'GET') {
          await matchesGolden(area, title, await call(route, token));
          return;
        }
        await recordWrite(area, title, () => call(route, token), route.target);
      });
    }
  }
}
