import { describeAuthFailures } from '../document/auth.ts';

describe('files auth failures', () => {
  describeAuthFailures('files', [
    { id: 'api:GET /files.{_format}', method: 'GET', path: '/files' },
    { id: 'api:POST /files', method: 'POST', path: '/files' },
    { id: 'api:GET /files/{id}.{_format}', method: 'GET', path: '/files/1' },
    {
      id: 'api:PUT /files/{id}.{_format}',
      method: 'PUT',
      path: '/files/1',
      body: { isActive: false },
      target: { file: 1 },
    },
    {
      id: 'api:DELETE /files/{id}.{_format}',
      method: 'DELETE',
      path: '/files/1',
      target: { file: 1 },
    },
  ]);
});
