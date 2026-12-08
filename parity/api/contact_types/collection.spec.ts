import { matchesGolden } from '../client/golden.ts';
import { fillCollection } from '../client/pages.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'contact_types';
const PATH = '/contact_types';
const ROW = '[P:api:GET /contact_types.{_format}]';
const PAGE_SIZE = 3;

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

async function get(query: string, token?: string): Promise<Response> {
  return send(`${PATH}?${query}`, token ?? (await demoToken()));
}

describe('contact_types collection', () => {
  // The table holds 5 fixture rows: 7 rows make three pages of three, the last one partial.
  beforeAll(async () => {
    await fillCollection(PATH, await demoToken(), 7, (index) => ({
      name: `Filled ${String(index)}`,
    }));
  });

  it(`list as group Demo ${ROW}`, async () => {
    await matchesGolden(AREA, `list as group Demo ${ROW}`, await get(''));
  });

  it(`list as role ROLE_CONTACT_TYPE_LIST ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_TYPE_LIST');
    await matchesGolden(
      AREA,
      `list as role ROLE_CONTACT_TYPE_LIST ${ROW}`,
      await get('', token),
    );
  });

  it.each([
    ['first page', 1],
    ['middle page', 2],
    ['last page', 3],
    ['page past the last', 4],
  ])(`list %s ${ROW}`, async (name, page) => {
    const title = `list ${name} ${ROW}`;
    const response = await get(
      `itemsPerPage=${String(PAGE_SIZE)}&page=${String(page)}`,
    );
    await matchesGolden(AREA, title, response);
  });

  it.each([
    ['filter id', 'id=2'],
    ['search name', 'name=ph'],
    ['filter createdAt after', 'createdAt[after]=2018-06-16T11:56:30'],
    ['filter createdAt before', 'createdAt[before]=2018-06-16T11:56:30'],
    [
      'filter updatedAt strictly_after',
      'updatedAt[strictly_after]=2018-06-16T11:56:30',
    ],
    [
      'filter updatedAt strictly_before',
      'updatedAt[strictly_before]=2018-06-16T11:56:30',
    ],
    ['order id ascending', 'order[id]=asc'],
    ['order name ascending', 'order[name]=asc'],
    ['order name descending', 'order[name]=desc'],
    ['order createdAt ascending', 'order[createdAt]=asc'],
    ['order updatedAt descending', 'order[updatedAt]=desc'],
  ])(`list %s ${ROW}`, async (name, query) => {
    await matchesGolden(AREA, `list ${name} ${ROW}`, await get(query));
  });

  it(`list filter, search, order and page combined ${ROW}`, async () => {
    const response = await get(
      'name=e&createdAt[after]=2018-06-16T11:56:30&order[name]=asc&itemsPerPage=2&page=2',
    );
    await matchesGolden(
      AREA,
      `list filter, search, order and page combined ${ROW}`,
      response,
    );
  });
});
