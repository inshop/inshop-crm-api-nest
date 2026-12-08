import { describeAuthFailures } from '../client/auth-failures.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'addresses';
const demo = (): Promise<string> =>
  loginAsGroup('Demo').then((login) => login.token);
const body = { client: '/clients/5', country: '/countries/3', city: 'Denied' };

describe('addresses auth failures', () => {
  describeAuthFailures(
    AREA,
    'list [P:api:GET /addresses.{_format}]',
    'GET',
    '/addresses',
    demo,
  );
  describeAuthFailures(
    AREA,
    'create [P:api:POST /addresses.{_format}]',
    'POST',
    '/addresses',
    demo,
    body,
  );
  describeAuthFailures(
    AREA,
    'read [P:api:GET /addresses/{id}.{_format}]',
    'GET',
    '/addresses/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'update [P:api:PUT /addresses/{id}.{_format}]',
    'PUT',
    '/addresses/1',
    demo,
    body,
  );
  describeAuthFailures(
    AREA,
    'delete [P:api:DELETE /addresses/{id}.{_format}]',
    'DELETE',
    '/addresses/1',
    demo,
  );
});
