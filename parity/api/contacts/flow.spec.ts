import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'contacts';
const TABLES = ['contact'];
const ENTITY = '[P:entity:Contact]';
const POST = '[P:api:POST /contacts.{_format}]';
const GET = '[P:api:GET /contacts/{id}.{_format}]';
const PUT = '[P:api:PUT /contacts/{id}.{_format}]';
const DELETE = '[P:api:DELETE /contacts/{id}.{_format}]';

describe('contacts flow', () => {
  it(`create, update, read and delete one contact ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`, async () => {
    const { token } = await loginAsGroup('Demo');
    const title = (step: string): string =>
      `flow ${step} ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`;

    let mark = await historyMark();
    const created = await send('/contacts', token, 'POST', {
      value: 'flow@example.com',
      contactType: '/contact_types/2',
      client: '/clients/1',
    });
    const { id } = (await created.clone().json()) as { id: number };
    const path = `/contacts/${String(id)}`;
    await matchesGolden(AREA, title('create'), created, {
      database: await databaseState(TABLES, mark),
    });

    mark = await historyMark();
    const updated = await send(path, token, 'PUT', {
      value: '+48 600 100 200',
      contactType: '/contact_types/1',
      client: '/clients/2',
    });
    await matchesGolden(AREA, title('update'), updated, {
      database: await databaseState(TABLES, mark),
    });

    await matchesGolden(AREA, title('read'), await send(path, token));

    mark = await historyMark();
    const deleted = await send(path, token, 'DELETE');
    await matchesGolden(AREA, title('delete'), deleted, {
      database: await databaseState(TABLES, mark),
    });
    await matchesGolden(
      AREA,
      title('read after delete'),
      await send(path, token),
    );
  });
});
