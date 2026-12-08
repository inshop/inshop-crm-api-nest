import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'contacts';
const ROW = '[P:api:GET /contacts/{id}.{_format}]';

describe('contacts item', () => {
  it(`read as group Demo ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read as group Demo ${ROW}`,
      await send('/contacts/1', token),
    );
  });

  it(`read as role ROLE_CONTACT_SHOW ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_SHOW');
    await matchesGolden(
      AREA,
      `read as role ROLE_CONTACT_SHOW ${ROW}`,
      await send('/contacts/2', token),
    );
  });

  it(`read unknown id ${ROW}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `read unknown id ${ROW}`,
      await send('/contacts/999999', token),
    );
  });
});
