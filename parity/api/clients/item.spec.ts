import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'clients';
const ROW = '[P:api:GET /clients/{id}.{_format}]';

describe('clients item', () => {
  it(`read as group Demo ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read as group Demo ${ROW}`,
      await send('/clients/1', token),
    );
  });

  it(`read as role ROLE_CLIENT_SHOW ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CLIENT_SHOW');
    await matchesGolden(
      AREA,
      `read as role ROLE_CLIENT_SHOW ${ROW}`,
      await send('/clients/2', token),
    );
  });

  it(`read unknown id ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read unknown id ${ROW}`,
      await send('/clients/999999', token),
    );
  });
});
