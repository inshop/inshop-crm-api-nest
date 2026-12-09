import { recordWrite } from './record-write.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const DELETE = '[P:api:DELETE /clients/{id}.{_format}]';

/** Creates a client of its own, which has no dependents, so legacy can delete it. */
async function create(username: string): Promise<string> {
  const { token } = await loginAsGroup('Demo');
  const response = await send('/clients', token, 'POST', {
    name: 'To delete',
    username,
    plainPassword: 'Delete-pass-1',
  });
  const body = (await response.json()) as { id: number };
  return `/clients/${String(body.id)}`;
}

describe('clients delete', () => {
  it(`delete as group Demo ${DELETE}`, async () => {
    const path = await create('delete.demo@example.com');
    const { token } = await loginAsGroup('Demo');
    await recordWrite(`delete as group Demo ${DELETE}`, () =>
      send(path, token, 'DELETE'),
    );
  });

  it(`delete as role ROLE_CLIENT_DELETE ${DELETE}`, async () => {
    const path = await create('delete.role@example.com');
    const { token } = await loginAsRole('ROLE_CLIENT_DELETE');
    await recordWrite(`delete as role ROLE_CLIENT_DELETE ${DELETE}`, () =>
      send(path, token, 'DELETE'),
    );
  });

  it(`delete an unknown id ${DELETE}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await recordWrite(`delete an unknown id ${DELETE}`, () =>
      send('/clients/999999', token, 'DELETE'),
    );
  });
});
