import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'countries';
const TABLES = ['country'];
const ENTITY = '[P:entity:Country]';
const POST = '[P:api:POST /countries.{_format}]';
const GET = '[P:api:GET /countries/{id}.{_format}]';
const PUT = '[P:api:PUT /countries/{id}.{_format}]';
const DELETE = '[P:api:DELETE /countries/{id}.{_format}]';

describe('countries flow', () => {
  it(`create, update, read and delete one item ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`, async () => {
    const { token } = await loginAsGroup('Demo');
    const title = (step: string): string =>
      `flow ${step} ${ENTITY} ${POST} ${GET} ${PUT} ${DELETE}`;

    let mark = await historyMark();
    const created = await send('/countries', token, 'POST', { name: 'Flow' });
    const { id } = (await created.clone().json()) as { id: number };
    const path = `/countries/${String(id)}`;
    await matchesGolden(AREA, title('create'), created, {
      database: await databaseState(TABLES, mark),
    });

    mark = await historyMark();
    const updated = await send(path, token, 'PUT', { name: 'Flow updated' });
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
