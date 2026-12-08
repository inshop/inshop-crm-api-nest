import { loginAsRole } from '../../harness/auth/login.ts';
import { recordWrite, sendJson } from '../document/writes.ts';

const AREA = 'documents';
const POST = '[P:api:POST /documents.{_format}]';
const PUT = '[P:api:PUT /documents/{id}.{_format}]';
const DELETE = '[P:api:DELETE /documents/{id}.{_format}]';
const UNKNOWN = 99999;

const VALID = {
  name: 'Parity document',
  client: '/clients/1',
  files: ['/files/1'],
};

describe('documents create', () => {
  const invalid = [
    { label: 'without a name', body: { client: '/clients/1' } },
    { label: 'with a blank name', body: { name: '' } },
    { label: 'with a name of the wrong type', body: { name: 123 } },
    {
      label: 'with an unknown client',
      body: { name: 'x', client: '/clients/99999' },
    },
    {
      label: 'with a client that is not an iri',
      body: { name: 'x', client: 'one' },
    },
    {
      label: 'with an unknown file',
      body: { name: 'x', files: ['/files/99999'] },
    },
    {
      label: 'with files of the wrong type',
      body: { name: 'x', files: 'one' },
    },
  ];
  for (const { label, body } of invalid) {
    it(`create ${label} ${POST}`, async () => {
      await recordWrite(AREA, `create ${label} ${POST}`, () =>
        sendJson('POST', '/documents', body),
      );
    });
  }

  it(`create with only a name ${POST}`, async () => {
    await recordWrite(AREA, `create with only a name ${POST}`, () =>
      sendJson('POST', '/documents', { name: 'Parity bare document' }),
    );
  });

  it(`create with a client and a file ${POST}`, async () => {
    await recordWrite(AREA, `create with a client and a file ${POST}`, () =>
      sendJson('POST', '/documents', VALID),
    );
  });

  it(`create as ROLE_DOCUMENT_CREATE ${POST}`, async () => {
    await recordWrite(AREA, `create as ROLE_DOCUMENT_CREATE ${POST}`, () =>
      sendJson('POST', '/documents', VALID, () =>
        loginAsRole('ROLE_DOCUMENT_CREATE'),
      ),
    );
  });
});

describe('documents update', () => {
  const invalid = [
    { label: 'with a blank name', body: { name: '' } },
    { label: 'with a name of the wrong type', body: { name: 123 } },
    { label: 'with an unknown client', body: { client: '/clients/99999' } },
    { label: 'with an unknown file', body: { files: ['/files/99999'] } },
  ];
  for (const { label, body } of invalid) {
    it(`update ${label} ${PUT}`, async () => {
      await recordWrite(
        AREA,
        `update ${label} ${PUT}`,
        () => sendJson('PUT', '/documents/3', body),
        { document: 3 },
      );
    });
  }

  it(`update the name ${PUT}`, async () => {
    await recordWrite(
      AREA,
      `update the name ${PUT}`,
      () => sendJson('PUT', '/documents/3', { name: 'Renamed document' }),
      { document: 3 },
    );
  });

  it(`update the client and the files ${PUT}`, async () => {
    await recordWrite(
      AREA,
      `update the client and the files ${PUT}`,
      () =>
        sendJson('PUT', '/documents/2', {
          name: 'Moved document',
          client: '/clients/2',
          files: ['/files/2', '/files/3'],
          isActive: false,
        }),
      { document: 2 },
    );
  });

  it(`update an unknown id ${PUT}`, async () => {
    await recordWrite(AREA, `update an unknown id ${PUT}`, () =>
      sendJson('PUT', `/documents/${String(UNKNOWN)}`, { name: 'x' }),
    );
  });

  it(`update as ROLE_DOCUMENT_UPDATE ${PUT}`, async () => {
    await recordWrite(
      AREA,
      `update as ROLE_DOCUMENT_UPDATE ${PUT}`,
      () =>
        sendJson('PUT', '/documents/4', { name: 'Role renamed' }, () =>
          loginAsRole('ROLE_DOCUMENT_UPDATE'),
        ),
      { document: 4 },
    );
  });
});

async function createBare(): Promise<number> {
  const response = await sendJson('POST', '/documents', {
    name: 'Parity bare document',
  });
  const body = (await response.json()) as { id: number };
  return body.id;
}

describe('documents delete', () => {
  it(`delete a document that has files and projects ${DELETE}`, async () => {
    await recordWrite(
      AREA,
      `delete a document that has files and projects ${DELETE}`,
      () => sendJson('DELETE', '/documents/5'),
      { document: 5 },
    );
  });

  it(`delete a document without relations ${DELETE}`, async () => {
    const id = await createBare();
    await recordWrite(
      AREA,
      `delete a document without relations ${DELETE}`,
      () => sendJson('DELETE', `/documents/${String(id)}`),
      { document: id },
    );
  });

  it(`delete an unknown id ${DELETE}`, async () => {
    await recordWrite(AREA, `delete an unknown id ${DELETE}`, () =>
      sendJson('DELETE', `/documents/${String(UNKNOWN)}`),
    );
  });

  it(`delete as ROLE_DOCUMENT_DELETE ${DELETE}`, async () => {
    const id = await createBare();
    await recordWrite(
      AREA,
      `delete as ROLE_DOCUMENT_DELETE ${DELETE}`,
      () =>
        sendJson('DELETE', `/documents/${String(id)}`, undefined, () =>
          loginAsRole('ROLE_DOCUMENT_DELETE'),
        ),
      { document: id },
    );
  });
});
