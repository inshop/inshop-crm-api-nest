import { loginAsRole } from '../../harness/auth/login.ts';
import {
  recordWrite,
  sendJson,
  uploadForm,
  uploadSample,
} from '../document/writes.ts';

const AREA = 'files';
const POST = '[P:api:POST /files]';
const PUT = '[P:api:PUT /files/{id}.{_format}]';
const DELETE = '[P:api:DELETE /files/{id}.{_format}]';
const UNKNOWN = 99999;

describe('files upload', () => {
  it(`upload without a file part ${POST}`, async () => {
    await recordWrite(AREA, `upload without a file part ${POST}`, () => {
      const form = new FormData();
      form.append('note', 'no file here');
      return uploadForm(form);
    });
  });

  it(`upload with an empty file part ${POST}`, async () => {
    await recordWrite(AREA, `upload with an empty file part ${POST}`, () => {
      const form = new FormData();
      form.append('file', new Blob([], { type: 'text/plain' }), 'empty.txt');
      return uploadForm(form);
    });
  });

  it(`upload a text file ${POST}`, async () => {
    await recordWrite(AREA, `upload a text file ${POST}`, () =>
      uploadSample('sample.txt', 'text/plain'),
    );
  });

  it(`upload an image ${POST}`, async () => {
    await recordWrite(AREA, `upload an image ${POST}`, () =>
      uploadSample('sample.png', 'image/png'),
    );
  });

  it(`upload as ROLE_FILE_CREATE ${POST}`, async () => {
    await recordWrite(AREA, `upload as ROLE_FILE_CREATE ${POST}`, () =>
      uploadSample('sample.txt', 'text/plain', () =>
        loginAsRole('ROLE_FILE_CREATE'),
      ),
    );
  });
});

describe('files update', () => {
  const cases = [
    { label: 'with an empty body', body: {} },
    {
      label: 'with a content url that is not writable',
      body: { contentUrl: 'other.txt' },
    },
    { label: 'with a flag of the wrong type', body: { isActive: 'maybe' } },
    { label: 'deactivating the file', body: { isActive: false } },
  ];
  for (const { label, body } of cases) {
    it(`update ${label} ${PUT}`, async () => {
      await recordWrite(
        AREA,
        `update ${label} ${PUT}`,
        () => sendJson('PUT', '/files/3', body),
        { file: 3 },
      );
    });
  }

  it(`update an unknown id ${PUT}`, async () => {
    await recordWrite(AREA, `update an unknown id ${PUT}`, () =>
      sendJson('PUT', `/files/${String(UNKNOWN)}`, {}),
    );
  });

  it(`update as ROLE_FILE_UPDATE ${PUT}`, async () => {
    await recordWrite(
      AREA,
      `update as ROLE_FILE_UPDATE ${PUT}`,
      () =>
        sendJson('PUT', '/files/4', { isActive: false }, () =>
          loginAsRole('ROLE_FILE_UPDATE'),
        ),
      { file: 4 },
    );
  });
});

describe('files delete', () => {
  it(`delete a file ${DELETE}`, async () => {
    await recordWrite(
      AREA,
      `delete a file ${DELETE}`,
      () => sendJson('DELETE', '/files/20'),
      {
        file: 20,
      },
    );
  });

  it(`delete a file that a document uses ${DELETE}`, async () => {
    await recordWrite(
      AREA,
      `delete a file that a document uses ${DELETE}`,
      () => sendJson('DELETE', '/files/7'),
      { file: 7 },
    );
  });

  it(`delete an unknown id ${DELETE}`, async () => {
    await recordWrite(AREA, `delete an unknown id ${DELETE}`, () =>
      sendJson('DELETE', `/files/${String(UNKNOWN)}`),
    );
  });

  it(`delete as ROLE_FILE_DELETE ${DELETE}`, async () => {
    await recordWrite(
      AREA,
      `delete as ROLE_FILE_DELETE ${DELETE}`,
      () =>
        sendJson('DELETE', '/files/19', undefined, () =>
          loginAsRole('ROLE_FILE_DELETE'),
        ),
      { file: 19 },
    );
  });
});
