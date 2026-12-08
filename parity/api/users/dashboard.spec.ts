import { loginAsRole } from '../../harness/auth/login.ts';
import { recordGet } from '../document/golden.ts';

const AREA = 'users';
const DASHBOARD = '[P:api:GET /users/dashboard]';

// DashboardAction reads no query parameter, so one request with parameters shows they are ignored.
describe('dashboard', () => {
  it(`dashboard of the Demo group ${DASHBOARD}`, async () => {
    await recordGet(
      AREA,
      `dashboard of the Demo group ${DASHBOARD}`,
      '/users/dashboard',
    );
  });

  it(`dashboard as ROLE_USER_DASHBOARD ${DASHBOARD}`, async () => {
    await recordGet(
      AREA,
      `dashboard as ROLE_USER_DASHBOARD ${DASHBOARD}`,
      '/users/dashboard',
      () => loginAsRole('ROLE_USER_DASHBOARD'),
    );
  });

  it(`dashboard ignores query parameters ${DASHBOARD}`, async () => {
    await recordGet(
      AREA,
      `dashboard ignores query parameters ${DASHBOARD}`,
      '/users/dashboard?days=7&page=2&order[id]=asc',
    );
  });
});
