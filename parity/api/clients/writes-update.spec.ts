import { PUT, UPDATE_INVALID } from './cases.ts';
import { recordWrite } from './record-write.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

describe('clients update', () => {
  it.each(UPDATE_INVALID)('update with %s %s', async (name, body) => {
    const { token } = await loginAsGroup('Demo');
    await recordWrite(`update with ${name} ${PUT}`, () =>
      send('/clients/1', token, 'PUT', body),
    );
  });
});
