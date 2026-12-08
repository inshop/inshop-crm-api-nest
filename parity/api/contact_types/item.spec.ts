import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'contact_types';
const ROW = '[P:api:GET /contact_types/{id}.{_format}]';

describe('contact_types item', () => {
  it(`read as group Demo ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read as group Demo ${ROW}`,
      await send('/contact_types/1', token),
    );
  });

  it(`read as role ROLE_CONTACT_TYPE_SHOW ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_TYPE_SHOW');
    await matchesGolden(
      AREA,
      `read as role ROLE_CONTACT_TYPE_SHOW ${ROW}`,
      await send('/contact_types/2', token),
    );
  });

  it(`read unknown id ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read unknown id ${ROW}`,
      await send('/contact_types/999999', token),
    );
  });
});
