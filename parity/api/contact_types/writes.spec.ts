import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';
import type { Json } from '../../harness/normalise/core.ts';

const AREA = 'contact_types';
const PATH = '/contact_types';
const TABLES = ['contact_type'];
const POST = '[P:api:POST /contact_types.{_format}]';
const PUT = '[P:api:PUT /contact_types/{id}.{_format}]';
const DELETE = '[P:api:DELETE /contact_types/{id}.{_format}]';

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

/** Creates an item of its own through POST, so a test does not depend on the others. */
async function create(name: string): Promise<string> {
  const response = await send(PATH, await demoToken(), 'POST', { name });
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

describe('contact_types writes', () => {
  it(`create as group Demo ${POST}`, async () => {
    await recordWrite(
      `create as group Demo ${POST}`,
      PATH,
      await demoToken(),
      'POST',
      {
        name: 'Created by Demo',
      },
    );
  });

  it(`create as role ROLE_CONTACT_TYPE_CREATE ${POST}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_TYPE_CREATE');
    await recordWrite(
      `create as role ROLE_CONTACT_TYPE_CREATE ${POST}`,
      PATH,
      token,
      'POST',
      {
        name: 'Created by role',
        isActive: false,
      },
    );
  });

  it.each([
    ['blank name', { name: '' }],
    ['missing name', {}],
    ['name of the wrong type', { name: 12 }],
    ['null name', { name: null }],
  ] as [string, Json][])(`create with %s ${POST}`, async (name, body) => {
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
      {
        name: 'Updated by Demo',
      },
    );
  });

  it(`update as role ROLE_CONTACT_TYPE_UPDATE ${PUT}`, async () => {
    const path = await create('To update by role');
    const { token } = await loginAsRole('ROLE_CONTACT_TYPE_UPDATE');
    await recordWrite(
      `update as role ROLE_CONTACT_TYPE_UPDATE ${PUT}`,
      path,
      token,
      'PUT',
      {
        name: 'Updated by role',
        isActive: false,
      },
    );
  });

  it.each([
    ['blank name', { name: '' }],
    ['name of the wrong type', { name: 12 }],
  ] as [string, Json][])(`update with %s ${PUT}`, async (name, body) => {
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
      {
        name: 'Nobody',
      },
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

  it(`delete as role ROLE_CONTACT_TYPE_DELETE ${DELETE}`, async () => {
    const path = await create('To delete by role');
    const { token } = await loginAsRole('ROLE_CONTACT_TYPE_DELETE');
    await recordWrite(
      `delete as role ROLE_CONTACT_TYPE_DELETE ${DELETE}`,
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
