import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';
import type { Json } from '../../harness/normalise/core.ts';

const AREA = 'contacts';
const PATH = '/contacts';
const TABLES = ['contact'];
const POST = '[P:api:POST /contacts.{_format}]';
const PUT = '[P:api:PUT /contacts/{id}.{_format}]';
const DELETE = '[P:api:DELETE /contacts/{id}.{_format}]';
const VALID = {
  value: 'valid@example.com',
  contactType: '/contact_types/2',
  client: '/clients/1',
};

const INVALID = [
  ['blank value', { ...VALID, value: '' }],
  ['missing value', { contactType: VALID.contactType, client: VALID.client }],
  ['null value', { ...VALID, value: null }],
  ['value of the wrong type', { ...VALID, value: 12 }],
  ['value that is too long', { ...VALID, value: 'x'.repeat(256) }],
  ['missing contact type', { value: VALID.value, client: VALID.client }],
  ['null contact type', { ...VALID, contactType: null }],
  ['unknown contact type', { ...VALID, contactType: '/contact_types/999999' }],
  ['contact type of the wrong type', { ...VALID, contactType: 12 }],
  ['missing client', { value: VALID.value, contactType: VALID.contactType }],
  ['null client', { ...VALID, client: null }],
  ['unknown client', { ...VALID, client: '/clients/999999' }],
  ['client of the wrong type', { ...VALID, client: 12 }],
] as [string, Json][];

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

/** Creates a contact of its own through POST, so a test does not depend on the others. */
async function create(value: string): Promise<string> {
  const response = await send(PATH, await demoToken(), 'POST', {
    ...VALID,
    value,
  });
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

describe('contacts writes', () => {
  it(`create as group Demo ${POST}`, async () => {
    await recordWrite(
      `create as group Demo ${POST}`,
      PATH,
      await demoToken(),
      'POST',
      { ...VALID, value: 'created-by-demo@example.com' },
    );
  });

  it(`create as role ROLE_CONTACT_CREATE ${POST}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_CREATE');
    await recordWrite(
      `create as role ROLE_CONTACT_CREATE ${POST}`,
      PATH,
      token,
      'POST',
      { ...VALID, value: '+48 600 000 000', isActive: false },
    );
  });

  it.each(INVALID)(`create with %s ${POST}`, async (name, body) => {
    await recordWrite(
      `create with ${name} ${POST}`,
      PATH,
      await demoToken(),
      'POST',
      body,
    );
  });

  it(`update as group Demo ${PUT}`, async () => {
    const path = await create('to-update-by-demo@example.com');
    await recordWrite(
      `update as group Demo ${PUT}`,
      path,
      await demoToken(),
      'PUT',
      { ...VALID, value: 'updated-by-demo@example.com' },
    );
  });

  it(`update as role ROLE_CONTACT_UPDATE ${PUT}`, async () => {
    const path = await create('to-update-by-role@example.com');
    const { token } = await loginAsRole('ROLE_CONTACT_UPDATE');
    await recordWrite(
      `update as role ROLE_CONTACT_UPDATE ${PUT}`,
      path,
      token,
      'PUT',
      {
        value: 'updated-by-role@example.com',
        contactType: '/contact_types/1',
        client: '/clients/3',
        isActive: false,
      },
    );
  });

  it.each(INVALID)(`update with %s ${PUT}`, async (name, body) => {
    const path = await create('to-update-badly@example.com');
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
      VALID,
    );
  });

  it(`delete as group Demo ${DELETE}`, async () => {
    const path = await create('to-delete-by-demo@example.com');
    await recordWrite(
      `delete as group Demo ${DELETE}`,
      path,
      await demoToken(),
      'DELETE',
    );
  });

  it(`delete as role ROLE_CONTACT_DELETE ${DELETE}`, async () => {
    const path = await create('to-delete-by-role@example.com');
    const { token } = await loginAsRole('ROLE_CONTACT_DELETE');
    await recordWrite(
      `delete as role ROLE_CONTACT_DELETE ${DELETE}`,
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
