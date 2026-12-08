import { describeAuthFailures } from '../client/auth-failures.ts';
import { loginAsGroup } from '../../harness/auth/login.ts';

const AREA = 'clients';
const demo = (): Promise<string> =>
  loginAsGroup('Demo').then((login) => login.token);

describe('clients auth failures', () => {
  describeAuthFailures(
    AREA,
    'list [P:api:GET /clients.{_format}]',
    'GET',
    '/clients',
    demo,
  );
  describeAuthFailures(
    AREA,
    'create [P:api:POST /clients.{_format}]',
    'POST',
    '/clients',
    demo,
    {
      name: 'Denied',
      username: 'denied@example.com',
      plainPassword: 'Denied-1',
    },
  );
  describeAuthFailures(
    AREA,
    'read [P:api:GET /clients/{id}.{_format}]',
    'GET',
    '/clients/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'update [P:api:PUT /clients/{id}.{_format}]',
    'PUT',
    '/clients/1',
    demo,
    { name: 'Denied' },
  );
  describeAuthFailures(
    AREA,
    'delete [P:api:DELETE /clients/{id}.{_format}]',
    'DELETE',
    '/clients/1',
    demo,
  );
  describeAuthFailures(
    AREA,
    'addresses [P:api:GET /clients/{id}/addresses.{_format}]',
    'GET',
    '/clients/1/addresses',
    demo,
  );
  describeAuthFailures(
    AREA,
    'contacts [P:api:GET /clients/{id}/contacts.{_format}]',
    'GET',
    '/clients/1/contacts',
    demo,
  );
  describeAuthFailures(
    AREA,
    'projects [P:api:GET /clients/{id}/projects.{_format}]',
    'GET',
    '/clients/1/projects',
    demo,
  );
  describeAuthFailures(
    AREA,
    'documents [P:api:GET /clients/{id}/documents.{_format}]',
    'GET',
    '/clients/1/documents',
    demo,
  );
  describeAuthFailures(
    AREA,
    'document files [P:api:GET /clients/{id}/documents/{documents}/files.{_format}]',
    'GET',
    '/clients/1/documents/1/files',
    demo,
  );
});
