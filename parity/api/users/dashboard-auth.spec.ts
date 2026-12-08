import { describeAuthFailures } from '../document/auth.ts';

describe('dashboard auth failures', () => {
  describeAuthFailures(
    'users',
    [
      {
        id: 'api:GET /users/dashboard',
        method: 'GET',
        path: '/users/dashboard',
      },
    ],
    'dashboard ',
  );
});
