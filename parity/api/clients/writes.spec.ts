import { recordWrite } from './record-write.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { request } from '../../harness/target.ts';
import type { Json } from '../../harness/normalise/core.ts';

const POST = '[P:api:POST /clients.{_format}]';
const VALID = { name: 'New client', username: 'new.client@example.com' };

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

describe('clients create', () => {
  it.each([
    ['blank name', { ...VALID, name: '' }],
    ['missing name', { username: VALID.username }],
    ['blank username', { ...VALID, username: '' }],
    ['missing username', { name: VALID.name }],
    ['username that is not an email', { ...VALID, username: 'not-an-email' }],
    [
      'username of an existing client',
      { ...VALID, username: 'dwisoky@yahoo.com' },
    ],
  ] as [string, Json][])('create with %s %s', async (name, body) => {
    const token = await demoToken();
    await recordWrite(`create with ${name} ${POST}`, () =>
      send('/clients', token, 'POST', body),
    );
  });

  // Shows whether the legacy API picks the message locale from the request (docs/PARITY.md L628).
  // send() sets no extra header, so this one request is built on the harness request().
  it(`create with blank name and Accept-Language pl ${POST}`, async () => {
    const token = await demoToken();
    await recordWrite(
      `create with blank name and Accept-Language pl ${POST}`,
      () =>
        request('/clients', {
          method: 'POST',
          headers: {
            authorization: `Bearer ${token}`,
            'content-type': 'application/json',
            'accept-language': 'pl',
          },
          body: JSON.stringify({ ...VALID, name: '' }),
        }),
    );
  });
});
