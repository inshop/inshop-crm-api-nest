import { calls } from './calls.ts';

describe('calls', () => {
  it('fills the format of a collection and sends ld+json headers', () => {
    expect(calls(['api:GET /roles.{_format}'])).toEqual([
      {
        id: 'api:GET /roles.{_format}',
        method: 'GET',
        path: '/roles.jsonld',
        headers: {
          accept: 'application/ld+json',
          'content-type': 'application/ld+json',
        },
      },
    ]);
  });

  it('fills the id of an item', () => {
    expect(calls(['api:GET /roles/{id}.{_format}'])[0]?.path).toBe(
      '/roles/1.jsonld',
    );
  });

  it('fills both params of a subresource', () => {
    expect(
      calls(['api:GET /clients/{id}/documents/{documents}/files.{_format}'])[0]
        ?.path,
    ).toBe('/clients/1/documents/1/files.jsonld');
  });

  it('sends an ANY route as GET with its path filled', () => {
    expect(calls(['api:ANY /{index}.{_format}'])[0]).toMatchObject({
      method: 'GET',
      path: '/index.jsonld',
    });
    expect(calls(['api:ANY /contexts/{shortName}.{_format}'])[0]?.path).toBe(
      '/contexts/Entrypoint.jsonld',
    );
  });

  it('fills the entity and the entity id of the history route', () => {
    expect(calls(['api:GET /histories/{entity}/{entityId}'])[0]?.path).toBe(
      '/histories/File/1',
    );
  });

  it('sends an empty JSON body for POST and PUT only', () => {
    const [post, put, remove] = calls([
      'api:POST /roles.{_format}',
      'api:PUT /roles/{id}.{_format}',
      'api:DELETE /roles/{id}.{_format}',
    ]);
    expect(post?.body).toBe('{}');
    expect(put?.body).toBe('{}');
    expect(remove).not.toHaveProperty('body');
  });

  it('puts safe calls first, then POST, PUT and DELETE, each in dump order', () => {
    const ids = [
      'api:DELETE /a/{id}.{_format}',
      'api:PUT /b/{id}.{_format}',
      'api:GET /c.{_format}',
      'api:POST /d.{_format}',
      'api:ANY /e',
      'api:POST /f.{_format}',
      'api:GET /g.{_format}',
    ];
    expect(calls(ids).map((call) => call.id)).toEqual([
      'api:GET /c.{_format}',
      'api:ANY /e',
      'api:GET /g.{_format}',
      'api:POST /d.{_format}',
      'api:POST /f.{_format}',
      'api:PUT /b/{id}.{_format}',
      'api:DELETE /a/{id}.{_format}',
    ]);
  });
});
