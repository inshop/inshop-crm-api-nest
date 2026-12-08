import { describeAuthFailures } from '../document/auth.ts';

describe('histories auth failures', () => {
  describeAuthFailures('histories', [
    { id: 'api:GET /histories.{_format}', method: 'GET', path: '/histories' },
    {
      id: 'api:GET /histories/{id}.{_format}',
      method: 'GET',
      path: '/histories/153',
    },
    {
      id: 'api:GET /histories/{entity}/{entityId}',
      method: 'GET',
      path: '/histories/Document/1',
    },
  ]);
});
