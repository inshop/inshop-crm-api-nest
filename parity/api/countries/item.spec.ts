import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'countries';
const ROW = '[P:api:GET /countries/{id}.{_format}]';

describe('countries item', () => {
  it(`read as group Demo ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read as group Demo ${ROW}`,
      await send('/countries/1', token),
    );
  });

  it(`read as role ROLE_COUNTRY_SHOW ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_COUNTRY_SHOW');
    await matchesGolden(
      AREA,
      `read as role ROLE_COUNTRY_SHOW ${ROW}`,
      await send('/countries/2', token),
    );
  });

  it(`read unknown id ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read unknown id ${ROW}`,
      await send('/countries/999999', token),
    );
  });
});
