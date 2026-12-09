import { describeAuthFailures } from '../client/auth-failures.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'countries';
const demo = (): Promise<string> =>
  loginAsGroup('Demo').then((login) => login.token);

describe('countries auth failures', () => {
  describeAuthFailures(
    AREA,
    'list [P:api:GET /countries.{_format}]',
    'GET',
    '/countries',
    demo,
  );
  describeAuthFailures(
    AREA,
    'create [P:api:POST /countries.{_format}]',
    'POST',
    '/countries',
    demo,
    {
      name: 'Denied',
    },
  );
  describeAuthFailures(
    AREA,
    'read [P:api:GET /countries/{id}.{_format}]',
    'GET',
    '/countries/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'update [P:api:PUT /countries/{id}.{_format}]',
    'PUT',
    '/countries/1',
    demo,
    {
      name: 'Denied',
    },
  );
  describeAuthFailures(
    AREA,
    'delete [P:api:DELETE /countries/{id}.{_format}]',
    'DELETE',
    '/countries/1',
    demo,
  );
});
