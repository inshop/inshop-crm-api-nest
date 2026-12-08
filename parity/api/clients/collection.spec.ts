import { matchesGolden } from '../client/golden.ts';
import { fillCollection } from '../client/pages.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'clients';
const PATH = '/clients';
const ROW = '[P:api:GET /clients.{_format}]';
const PAGE_SIZE = 3;

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

async function get(query: string, token?: string): Promise<Response> {
  return send(`${PATH}?${query}`, token ?? (await demoToken()));
}

describe('clients collection', () => {
  // The table holds 10 fixture rows: 13 rows make five pages of three, the last one partial.
  beforeAll(async () => {
    await fillCollection(PATH, await demoToken(), 13, (index) => ({
      name: `Filled ${String(index)}`,
      username: `filled${String(index)}@example.com`,
      plainPassword: 'Filled-pass-1',
    }));
  });

  it(`list as group Demo ${ROW}`, async () => {
    await matchesGolden(AREA, `list as group Demo ${ROW}`, await get(''));
  });

  it(`list as role ROLE_CLIENT_LIST ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CLIENT_LIST');
    await matchesGolden(
      AREA,
      `list as role ROLE_CLIENT_LIST ${ROW}`,
      await get('', token),
    );
  });

  it.each([
    ['first page', 1],
    ['middle page', 3],
    ['last page', 5],
    ['page past the last', 6],
  ])(`list %s ${ROW}`, async (name, page) => {
    const title = `list ${name} ${ROW}`;
    const response = await get(
      `itemsPerPage=${String(PAGE_SIZE)}&page=${String(page)}`,
    );
    await matchesGolden(AREA, title, response);
  });

  it.each([
    ['filter id', 'id=2'],
    ['search name', 'name=al'],
    ['filter labels.id', 'labels.id=1'],
    ['search contacts.value', 'contacts.value=a'],
    ['search description', 'description=et'],
    ['filter createdAt after', 'createdAt[after]=2024-01-01T00:00:00'],
    ['filter createdAt before', 'createdAt[before]=2024-01-01T00:00:00'],
    [
      'filter updatedAt strictly_after',
      'updatedAt[strictly_after]=2024-01-15T10:00:00',
    ],
    [
      'filter updatedAt strictly_before',
      'updatedAt[strictly_before]=2024-01-15T10:00:00',
    ],
    ['order id ascending', 'order[id]=asc'],
    ['order name ascending', 'order[name]=asc'],
    ['order name descending', 'order[name]=desc'],
    ['order description ascending', 'order[description]=asc'],
    ['order createdAt ascending', 'order[createdAt]=asc'],
    ['order updatedAt descending', 'order[updatedAt]=desc'],
  ])(`list %s ${ROW}`, async (name, query) => {
    await matchesGolden(AREA, `list ${name} ${ROW}`, await get(query));
  });

  it(`list filter, search, order and page combined ${ROW}`, async () => {
    const response = await get(
      'name=a&contacts.value=a&createdAt[after]=2023-01-01T00:00:00&order[name]=asc&itemsPerPage=2&page=2',
    );
    await matchesGolden(
      AREA,
      `list filter, search, order and page combined ${ROW}`,
      response,
    );
  });
});
