import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'addresses';
const TABLES = ['address'];
const ENTITY = '[P:entity:Address]';
const POST = '[P:api:POST /addresses.{_format}]';
const GET = '[P:api:GET /addresses/{id}.{_format}]';
const PUT = '[P:api:PUT /addresses/{id}.{_format}]';
const DELETE = '[P:api:DELETE /addresses/{id}.{_format}]';

describe('addresses flow', () => {
  it(`create, update, read and delete one item ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`, async () => {
    const { token } = await loginAsGroup('Demo');
    const title = (step: string): string =>
      `flow ${step} ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`;

    let mark = await historyMark();
    const created = await send('/addresses', token, 'POST', {
      client: '/clients/5',
      country: '/countries/3',
      city: 'Flowtown',
      street: 'Flow street',
      building: '1',
    });
    const { id } = (await created.clone().json()) as { id: number };
    const path = `/addresses/${String(id)}`;
    await matchesGolden(AREA, title('create'), created, {
      database: await databaseState(TABLES, mark),
    });

    mark = await historyMark();
    const updated = await send(path, token, 'PUT', {
      client: '/clients/5',
      country: '/countries/4',
      city: 'Flowtown updated',
      street: 'Flow street updated',
      building: '2',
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
