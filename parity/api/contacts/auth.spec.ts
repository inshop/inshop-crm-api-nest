import { describeAuthFailures } from '../client/auth-failures.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'contacts';
const demo = (): Promise<string> =>
  loginAsGroup('Demo').then((login) => login.token);
const BODY = {
  value: 'denied@example.com',
  contactType: '/contact_types/2',
  client: '/clients/1',
};

describe('contacts auth failures', () => {
  describeAuthFailures(
    AREA,
    'list [P:api:GET /contacts.{_format}]',
    'GET',
    '/contacts',
    demo,
  );
  describeAuthFailures(
    AREA,
    'create [P:api:POST /contacts.{_format}]',
    'POST',
    '/contacts',
    demo,
    BODY,
  );
  describeAuthFailures(
    AREA,
    'read [P:api:GET /contacts/{id}.{_format}]',
    'GET',
    '/contacts/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'update [P:api:PUT /contacts/{id}.{_format}]',
    'PUT',
    '/contacts/1',
    demo,
    BODY,
  );
  describeAuthFailures(
    AREA,
    'delete [P:api:DELETE /contacts/{id}.{_format}]',
    'DELETE',
    '/contacts/1',
    demo,
  );
});
