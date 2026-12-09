import { CREATE_INVALID, POST, PUT, UPDATE_INVALID, valid } from './cases.ts';
import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';
import type { Json } from '../../harness/normalise/core.ts';

const AREA = 'addresses';
const PATH = '/addresses';
const TABLES = ['address'];
const DELETE = '[P:api:DELETE /addresses/{id}.{_format}]';

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

/** Creates an address of its own through POST, so a test does not depend on the others. */
async function create(city: string): Promise<string> {
  const response = await send(PATH, await demoToken(), 'POST', valid(city));
  const body = (await response.json()) as { id: number };
  return `${PATH}/${String(body.id)}`;
}

/** Sends the write, then records the response and the state it left. */
async function recordWrite(
  title: string,
  path: string,
  token: string,
  method: string,
  body?: Json,
): Promise<void> {
  const mark = await historyMark();
  const response = await send(path, token, method, body);
  const database = await databaseState(TABLES, mark);
  await matchesGolden(AREA, title, response, { database });
}

describe('addresses writes', () => {
  it(`create as group Demo ${POST}`, async () => {
    await recordWrite(
      `create as group Demo ${POST}`,
      PATH,
      await demoToken(),
      'POST',
      valid('Created by Demo'),
    );
  });

  it(`create as role ROLE_ADDRESS_CREATE ${POST}`, async () => {
    const { token } = await loginAsRole('ROLE_ADDRESS_CREATE');
    await recordWrite(
      `create as role ROLE_ADDRESS_CREATE ${POST}`,
      PATH,
      token,
      'POST',
      { ...(valid('Created by role') as object), isActive: false },
    );
  });

  it.each(CREATE_INVALID)(`create with %s ${POST}`, async (name, body) => {
    await recordWrite(
      `create with ${name} ${POST}`,
      PATH,
      await demoToken(),
      'POST',
      body,
    );
  });

  it(`update as group Demo ${PUT}`, async () => {
    const path = await create('To update by Demo');
    await recordWrite(
      `update as group Demo ${PUT}`,
      path,
      await demoToken(),
      'PUT',
      valid('Updated by Demo'),
    );
  });

  it(`update as role ROLE_ADDRESS_UPDATE ${PUT}`, async () => {
    const path = await create('To update by role');
    const { token } = await loginAsRole('ROLE_ADDRESS_UPDATE');
    await recordWrite(
      `update as role ROLE_ADDRESS_UPDATE ${PUT}`,
      path,
      token,
      'PUT',
      {
        ...(valid('Updated by role') as object),
        isActive: false,
      },
    );
  });

  it.each(UPDATE_INVALID)(`update with %s ${PUT}`, async (name, body) => {
    const path = await create('To update badly');
    await recordWrite(
      `update with ${name} ${PUT}`,
      path,
      await demoToken(),
      'PUT',
      body,
    );
  });

  it(`update of an unknown id ${PUT}`, async () => {
    await recordWrite(
      `update of an unknown id ${PUT}`,
      `${PATH}/999999`,
      await demoToken(),
      'PUT',
      valid('Nobody'),
    );
  });

  it(`delete as group Demo ${DELETE}`, async () => {
    const path = await create('To delete by Demo');
    await recordWrite(
      `delete as group Demo ${DELETE}`,
      path,
      await demoToken(),
      'DELETE',
    );
  });

  it(`delete as role ROLE_ADDRESS_DELETE ${DELETE}`, async () => {
    const path = await create('To delete by role');
    const { token } = await loginAsRole('ROLE_ADDRESS_DELETE');
    await recordWrite(
      `delete as role ROLE_ADDRESS_DELETE ${DELETE}`,
      path,
      token,
      'DELETE',
    );
  });

  it(`delete of an unknown id ${DELETE}`, async () => {
    await recordWrite(
      `delete of an unknown id ${DELETE}`,
      `${PATH}/999999`,
      await demoToken(),
      'DELETE',
    );
  });
});
