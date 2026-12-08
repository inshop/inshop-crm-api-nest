import { describeAuthFailures } from '../client/auth-failures.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'contact_types';
const demo = (): Promise<string> =>
  loginAsGroup('Demo').then((login) => login.token);

describe('contact_types auth failures', () => {
  describeAuthFailures(
    AREA,
    'list [P:api:GET /contact_types.{_format}]',
    'GET',
    '/contact_types',
    demo,
  );
  describeAuthFailures(
    AREA,
    'create [P:api:POST /contact_types.{_format}]',
    'POST',
    '/contact_types',
    demo,
    {
      name: 'Denied',
    },
  );
  describeAuthFailures(
    AREA,
    'read [P:api:GET /contact_types/{id}.{_format}]',
    'GET',
    '/contact_types/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'update [P:api:PUT /contact_types/{id}.{_format}]',
    'PUT',
    '/contact_types/1',
    demo,
    {
      name: 'Denied',
    },
  );
  describeAuthFailures(
    AREA,
    'delete [P:api:DELETE /contact_types/{id}.{_format}]',
    'DELETE',
    '/contact_types/1',
    demo,
  );
});
