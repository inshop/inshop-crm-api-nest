import { loginAsUser } from '../../harness/auth/login.ts';
import { query } from '../../harness/database.ts';
import type { Json } from '../../harness/normalise/core.ts';
import { capture } from '../../harness/golden/capture.ts';
import { checkGolden } from '../../harness/golden/check.ts';
import { request } from '../../harness/target.ts';
import { readMail } from '../../stubs/mail/inbox.ts';

const JSON_HEADERS = { 'content-type': 'application/json' };

async function matchesGolden(
  title: string,
  response: Response,
  extras?: Parameters<typeof capture>[1],
): Promise<void> {
  const record = await capture(response, extras);
  const { actual, expected } = await checkGolden('smoke', title, record);
  expect(actual).toBe(expected);
}

describe('smoke requests', () => {
  it('login [P:api:POST /login]', async () => {
    const response = await request('/login', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({ username: 'demo', password: 'demo' }),
    });
    // gesdinet stores the refresh token it issues: that row is the write's state.
    const database = {
      refresh_tokens: await query(
        'SELECT id, refresh_token, username, valid::text AS valid FROM refresh_tokens ORDER BY id',
      ),
    };
    await matchesGolden('login [P:api:POST /login]', response, {
      database: database as Json,
    });
  });

  it('collection as admin [P:api:GET /roles.{_format}]', async () => {
    const { token } = await loginAsUser('demo');
    const response = await request('/roles', {
      headers: { authorization: `Bearer ${token}` },
    });
    await matchesGolden(
      'collection as admin [P:api:GET /roles.{_format}]',
      response,
    );
  });

  it('no token [P:api:GET /roles.{_format}]', async () => {
    const response = await request('/roles');
    await matchesGolden('no token [P:api:GET /roles.{_format}]', response);
  });

  it('remind password [P:api:POST /frontend/remind/password]', async () => {
    const [client] = (await query(
      'SELECT username FROM client ORDER BY id LIMIT 1',
    )) as { username: string }[];
    const username = client?.username ?? '';
    const response = await request('/frontend/remind/password', {
      method: 'POST',
      headers: JSON_HEADERS,
      body: JSON.stringify({ username }),
    });
    const database = {
      client: await query(
        'SELECT id, username, token, token_created_at::text AS token_created_at FROM client WHERE username = $1 ORDER BY id',
        [username],
      ),
    };
    await matchesGolden(
      'remind password [P:api:POST /frontend/remind/password]',
      response,
      {
        database: database as Json,
        mail: (await readMail()).map((mail) => ({ ...mail })),
      },
    );
  });
});
