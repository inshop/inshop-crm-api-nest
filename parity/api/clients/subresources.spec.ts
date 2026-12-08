import { matchesGolden } from '../client/golden.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'clients';

// Client 1 owns addresses, contacts, projects and documents; document 1 has a file.
const ROUTES = [
  [
    'addresses',
    '/clients/1/addresses',
    'api:GET /clients/{id}/addresses.{_format}',
    'ROLE_ADDRESS_LIST',
  ],
  [
    'contacts',
    '/clients/1/contacts',
    'api:GET /clients/{id}/contacts.{_format}',
    'ROLE_CONTACT_LIST',
  ],
  [
    'projects',
    '/clients/1/projects',
    'api:GET /clients/{id}/projects.{_format}',
    'ROLE_PROJECT_LIST',
  ],
  [
    'documents',
    '/clients/1/documents',
    'api:GET /clients/{id}/documents.{_format}',
    'ROLE_DOCUMENT_LIST',
  ],
  [
    'document files',
    '/clients/1/documents/1/files',
    'api:GET /clients/{id}/documents/{documents}/files.{_format}',
    'ROLE_FILE_LIST',
  ],
] as const;

describe.each(ROUTES)('clients %s', (name, path, id, role) => {
  const row = `[P:${id}]`;

  it(`${name} as group Demo ${row}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `${name} as group Demo ${row}`,
      await send(path, token),
    );
  });

  it(`${name} as role ${role} ${row}`, async () => {
    const { token } = await loginAsRole(role);
    await matchesGolden(
      AREA,
      `${name} as role ${role} ${row}`,
      await send(path, token),
    );
  });

  it(`${name} of an unknown client ${row}`, async () => {
    const { token } = await loginAsGroup('Demo');
    await matchesGolden(
      AREA,
      `${name} of an unknown client ${row}`,
      await send(path.replace('/clients/1', '/clients/999999'), token),
    );
  });
});
