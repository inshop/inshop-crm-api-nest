import { recordGet } from '../document/golden.ts';
import { recordWrite, sendJson, uploadSample } from '../document/writes.ts';

const AREA = 'documents';
const UPLOAD = '[P:api:POST /files]';
const CREATE = '[P:api:POST /documents.{_format}]';
const FILES = '[P:api:GET /documents/{id}/files.{_format}]';
const HISTORY = '[P:api:GET /histories/{entity}/{entityId}]';

async function idOf(response: Response): Promise<number> {
  const body = (await response.json()) as { '@id': string };
  return Number(body['@id'].split('/').pop());
}

// One flow: upload a file, link it to a new document, then read it back through the document and its history.
describe('document with an uploaded file', () => {
  it('uploads a file, links it to a new document and reads both back', async () => {
    const uploaded = await recordWrite(
      AREA,
      `scenario: upload a file ${UPLOAD}`,
      () => uploadSample('sample.txt', 'text/plain'),
    );
    const fileId = await idOf(uploaded);

    const created = await recordWrite(
      AREA,
      `scenario: create a document that links the file ${CREATE}`,
      () =>
        sendJson('POST', '/documents', {
          name: 'Scenario document',
          client: '/clients/1',
          files: [`/files/${String(fileId)}`],
        }),
      { file: fileId },
    );
    const documentId = await idOf(created);

    await recordGet(
      AREA,
      `scenario: files of the new document ${FILES}`,
      `/documents/${String(documentId)}/files`,
    );
    await recordGet(
      AREA,
      `scenario: history of the new document ${HISTORY}`,
      `/histories/Document/${String(documentId)}`,
    );
  });
});
