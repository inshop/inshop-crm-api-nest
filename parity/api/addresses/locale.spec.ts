import { CREATE_INVALID, POST, PUT, UPDATE_INVALID, valid } from './cases.ts';
import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { request } from '../../harness/target.ts';
import type { Json } from '../../harness/normalise/core.ts';

const AREA = 'addresses';
const PATH = '/addresses';
const TABLES = ['address'];

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

/** Creates an address of its own through POST, so the update does not depend on the others. */
async function create(): Promise<string> {
  const response = await send(
    PATH,
    await demoToken(),
    'POST',
    valid('To update badly'),
  );
  const body = (await response.json()) as { id: number };
  return `${PATH}/${String(body.id)}`;
}

/** Sends the write with the Polish locale, then records the response and the state it left. */
async function recordWrite(
  title: string,
  path: string,
  method: string,
  body: Json,
): Promise<void> {
  const token = await demoToken();
  const mark = await historyMark();
  const response = await request(path, {
    method,
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      'accept-language': 'pl',
    },
    body: JSON.stringify(body),
  });
  const database = await databaseState(TABLES, mark);
  await matchesGolden(AREA, title, response, { database });
}

describe('addresses validation errors in Polish', () => {
  it.each(CREATE_INVALID)(`create with %s ${POST} (pl)`, async (name, body) => {
    await recordWrite(`create with ${name} ${POST} (pl)`, PATH, 'POST', body);
  });

  it.each(UPDATE_INVALID)(`update with %s ${PUT} (pl)`, async (name, body) => {
    await recordWrite(
      `update with ${name} ${PUT} (pl)`,
      await create(),
      'PUT',
      body,
    );
  });
});
