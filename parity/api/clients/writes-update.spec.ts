import { recordWrite } from './record-write.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import type { Json } from '../../harness/normalise/core.ts';

const PUT = '[P:api:PUT /clients/{id}.{_format}]';

describe('clients update', () => {
  it.each([
    ['blank name', { name: '' }],
    ['blank username', { username: '' }],
    ['username that is not an email', { username: 'not-an-email' }],
    ['username of another client', { username: 'dwisoky@yahoo.com' }],
  ] as [string, Json][])('update with %s %s', async (name, body) => {
    const { token } = await loginAsGroup('Demo');
    await recordWrite(`update with ${name} ${PUT}`, () =>
      send('/clients/1', token, 'PUT', body),
    );
  });
});
