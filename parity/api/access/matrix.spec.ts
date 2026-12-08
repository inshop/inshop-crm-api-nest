import { readFileSync } from 'node:fs';
import { routeIds, ROUTES_PATH } from '../../coverage/routes.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { groups, roles } from '../../harness/auth/principals.ts';
import { loginAsOnlyRole } from '../../harness/auth/single-role.ts';
import { closeDatabase, query } from '../../harness/database.ts';
import { checkGolden } from '../../harness/golden/check.ts';
import type { Json } from '../../harness/normalise/core.ts';
import { readParitySettings } from '../../harness/settings.ts';
import { restoreSnapshot } from '../../harness/stack/postgres.ts';
import { request } from '../../harness/target.ts';
import { calls } from './calls.ts';
import type { Call } from './calls.ts';
import { isCollection, outcome } from './outcome.ts';

// One principal makes over 110 calls to the one legacy server (every route
// once, plus the Demo reference for each collection it can read), so the 5 s
// default of a single test cannot cover that work.
const PRINCIPAL_TIMEOUT_MS = 120_000;

interface Answer {
  status: number;
  body: unknown;
}

const principals = [
  ...groups.map(({ name }) => ({ name, login: () => loginAsGroup(name) })),
  ...roles.map(({ role }) => ({
    name: role,
    login: () => loginAsOnlyRole(role),
  })),
];

async function send(call: Call, token: string): Promise<Answer> {
  const response = await request(call.path, {
    method: call.method,
    headers: { ...call.headers, authorization: `Bearer ${token}` },
    ...(call.body === undefined ? {} : { body: call.body }),
  });
  const text = await response.text();
  try {
    return { status: response.status, body: JSON.parse(text) as unknown };
  } catch {
    return { status: response.status, body: undefined };
  }
}

function isSafe(call: Call): boolean {
  return call.method === 'GET';
}

async function sendAll(
  list: Call[],
  token: string,
): Promise<Map<string, Answer>> {
  const answers = await Promise.all(list.map((call) => send(call, token)));
  return new Map(
    list.map((call, index) => [call.id, answers[index] as Answer]),
  );
}

// The calls go one at a time in the order calls() gives.
async function sendInOrder(
  list: Call[],
  token: string,
): Promise<Map<string, Answer>> {
  const answers = new Map<string, Answer>();
  for (const call of list) {
    answers.set(call.id, await send(call, token));
  }
  return answers;
}

describe('access matrix', () => {
  beforeEach(async () => {
    await closeDatabase();
    await restoreSnapshot(readParitySettings());
    // The snapshot holds no label, so without this row the label item routes
    // answer 404 before their access check.
    await query(
      `INSERT INTO label (id, name, created_at, updated_at, is_active)
       VALUES (nextval('public.label_id_seq'), $1, now(), now(), true)`,
      ['parity label'],
    );
  });

  it.each(principals)(
    '$name [P:access-api:$name]',
    async ({ name, login }) => {
      const title = `${name} [P:access-api:${name}]`;
      const ids = routeIds(readFileSync(ROUTES_PATH, 'utf8'));
      const all = calls(ids);
      const safe = all.filter(isSafe);
      const { token } = await login();
      const { token: demoToken } = await loginAsGroup('Demo');

      const own = await sendAll(safe, token);
      // Only a collection the principal can read has a total to compare.
      const reference = await sendAll(
        safe.filter((call) => isCollection(own.get(call.id)?.body)),
        demoToken,
      );
      // A POST with an empty body and a PUT on row 1 do not depend on each
      // other, so they go together. Deleting a row can break another delete
      // through a foreign key, so the DELETE calls go one at a time.
      const changes = await sendAll(
        all.filter(({ method }) => method === 'POST' || method === 'PUT'),
        token,
      );
      const removals = await sendInOrder(
        all.filter(({ method }) => method === 'DELETE'),
        token,
      );
      const answers = new Map([...own, ...changes, ...removals]);

      const routes: { [id: string]: Json } = {};
      for (const call of all) {
        const { status, body } = answers.get(call.id) as Answer;
        const total = (
          reference.get(call.id)?.body as
            { 'hydra:totalItems'?: number } | undefined
        )?.['hydra:totalItems'];
        routes[call.id] = { ...outcome(status, body, total) };
      }
      expect(Object.keys(routes).sort()).toEqual([...ids].sort());

      const { actual, expected } = await checkGolden('access', title, {
        routes,
      });
      expect(actual).toBe(expected);
    },
    PRINCIPAL_TIMEOUT_MS,
  );
});
