import { CREATE_INVALID, POST, PUT, UPDATE_INVALID } from './cases.ts';
import { recordWrite } from './record-write.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { request } from '../../harness/target.ts';
import type { Json } from '../../harness/normalise/core.ts';

/** Sends the write with the Polish locale, then records the response and the state it left. */
async function recordPolish(
  title: string,
  path: string,
  method: string,
  body: Json,
): Promise<void> {
  const { token } = await loginAsGroup('Demo');
  await recordWrite(title, () =>
    request(path, {
      method,
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
        'accept-language': 'pl',
      },
      body: JSON.stringify(body),
    }),
  );
}

describe('clients validation errors in Polish', () => {
  // 'blank name' is already recorded by writes.spec.ts as the Accept-Language pl case.
  it.each(CREATE_INVALID.filter(([name]) => name !== 'blank name'))(
    `create with %s ${POST} (pl)`,
    async (name, body) => {
      await recordPolish(
        `create with ${name} ${POST} (pl)`,
        '/clients',
        'POST',
        body,
      );
    },
  );

  it.each(UPDATE_INVALID)(`update with %s ${PUT} (pl)`, async (name, body) => {
    await recordPolish(
      `update with ${name} ${PUT} (pl)`,
      '/clients/1',
      'PUT',
      body,
    );
  });
});
