import { CREATE_INVALID, POST, VALID } from './cases.ts';
import { recordWrite } from './record-write.ts';
import { send } from '../client/send.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { request } from '../../harness/target.ts';

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

describe('clients create', () => {
  it.each(CREATE_INVALID)('create with %s %s', async (name, body) => {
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
