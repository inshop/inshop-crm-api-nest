import { routeIds } from './routes.ts';

const TABLE = `
 ---------------------- -------------- -------- ------ ---------------------
  Name                   Method         Scheme   Host   Path
 ---------------------- -------------- -------- ------ ---------------------
  api_roles_get          GET            ANY      ANY    /roles.{_format}
  api_things             GET|POST       ANY      ANY    /things
  api_entrypoint         ANY            ANY      ANY    /{index}.{_format}
 ---------------------- -------------- -------- ------ ---------------------
`;

describe('routeIds', () => {
  it('gives one id for a single-method route', () => {
    expect(routeIds(TABLE)).toContain('api:GET /roles.{_format}');
  });

  it('gives one id per method of a multi-method route', () => {
    expect(routeIds(TABLE)).toEqual(
      expect.arrayContaining(['api:GET /things', 'api:POST /things']),
    );
  });

  it('keeps ANY and the dump order, and skips header and separator lines', () => {
    expect(routeIds(TABLE)).toEqual([
      'api:GET /roles.{_format}',
      'api:GET /things',
      'api:POST /things',
      'api:ANY /{index}.{_format}',
    ]);
  });
});
