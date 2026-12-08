import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'addresses';
const ROW = '[P:api:GET /addresses/{id}.{_format}]';

describe('addresses item', () => {
  it(`read as group Demo ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read as group Demo ${ROW}`,
      await send('/addresses/1', token),
    );
  });

  it(`read as role ROLE_ADDRESS_SHOW ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_ADDRESS_SHOW');
    await matchesGolden(
      AREA,
      `read as role ROLE_ADDRESS_SHOW ${ROW}`,
      await send('/addresses/2', token),
    );
  });

  it(`read unknown id ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read unknown id ${ROW}`,
      await send('/addresses/999999', token),
    );
  });
});
