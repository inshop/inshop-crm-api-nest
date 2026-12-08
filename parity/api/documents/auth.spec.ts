import { describeAuthFailures } from '../document/auth.ts';

describe('documents auth failures', () => {
  describeAuthFailures('documents', [
    { id: 'api:GET /documents.{_format}', method: 'GET', path: '/documents' },
    {
      id: 'api:POST /documents.{_format}',
      method: 'POST',
      path: '/documents',
      body: { name: 'Never created' },
    },
    {
      id: 'api:GET /documents/{id}.{_format}',
      method: 'GET',
      path: '/documents/1',
    },
    {
      id: 'api:PUT /documents/{id}.{_format}',
      method: 'PUT',
      path: '/documents/1',
      body: { name: 'Never renamed' },
      target: { document: 1 },
    },
    {
      id: 'api:DELETE /documents/{id}.{_format}',
      method: 'DELETE',
      path: '/documents/1',
      target: { document: 1 },
    },
    {
      id: 'api:GET /documents/{id}/files.{_format}',
      method: 'GET',
      path: '/documents/1/files',
    },
  ]);
});
