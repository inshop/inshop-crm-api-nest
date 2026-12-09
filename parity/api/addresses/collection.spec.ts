import { matchesGolden } from '../client/golden.ts';
import { fillCollection } from '../client/pages.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'addresses';
const PATH = '/addresses';
const ROW = '[P:api:GET /addresses.{_format}]';
const PAGE_SIZE = 15;

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

async function get(query: string, token?: string): Promise<Response> {
  return send(`${PATH}?${query}`, token ?? (await demoToken()));
}

describe('addresses collection', () => {
  // The table holds 50 fixture rows: 53 rows make four pages of fifteen, the last one partial.
  beforeAll(async () => {
    await fillCollection(PATH, await demoToken(), 53, (index) => ({
      client: '/clients/5',
      country: '/countries/3',
      city: `Filled ${String(index)}`,
      street: `Filled street ${String(index)}`,
      building: String(index),
    }));
  });

  it(`list as group Demo ${ROW}`, async () => {
    await matchesGolden(AREA, `list as group Demo ${ROW}`, await get(''));
  });

  it(`list as role ROLE_ADDRESS_LIST ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_ADDRESS_LIST');
    await matchesGolden(
      AREA,
      `list as role ROLE_ADDRESS_LIST ${ROW}`,
      await get('', token),
    );
  });

  it.each([
    ['first page', 1],
    ['middle page', 2],
    ['last page', 4],
    ['page past the last', 5],
  ])(`list %s ${ROW}`, async (name, page) => {
    const response = await get(
      `itemsPerPage=${String(PAGE_SIZE)}&page=${String(page)}`,
    );
    await matchesGolden(AREA, `list ${name} ${ROW}`, response);
  });

  it.each([
    ['filter id', 'id=2'],
    ['search country name', 'country.name=Mont'],
    ['search region', 'region=Ferry'],
    ['search district', 'district=Circles'],
    ['search postCode', 'postCode=88122'],
    ['search street', 'street=Lake'],
    ['search building', 'building=12'],
    ['search apartment', 'apartment=53'],
    ['search comment', 'comment=Braun'],
    ['search city name', 'city.name=ton'],
    ['filter createdAt after', 'createdAt[after]=2024-01-15T10:00:00'],
    ['filter createdAt before', 'createdAt[before]=2024-01-15T10:00:00'],
    [
      'filter updatedAt strictly_after',
      'updatedAt[strictly_after]=2024-01-15T10:00:00',
    ],
    [
      'filter updatedAt strictly_before',
      'updatedAt[strictly_before]=2024-01-15T10:00:00',
    ],
    ['order id ascending', 'order[id]=asc'],
    ['order country name ascending', 'order[country.name]=asc'],
    ['order street descending', 'order[street]=desc'],
    ['order postCode ascending', 'order[postCode]=asc'],
    ['order createdAt ascending', 'order[createdAt]=asc'],
    ['order updatedAt descending', 'order[updatedAt]=desc'],
  ])(`list %s ${ROW}`, async (name, query) => {
    await matchesGolden(AREA, `list ${name} ${ROW}`, await get(query));
  });

  it(`list filter, search, order and page combined ${ROW}`, async () => {
    const response = await get(
      'country.name=Mont&street=street&order[street]=asc&itemsPerPage=2&page=2',
    );
    await matchesGolden(
      AREA,
      `list filter, search, order and page combined ${ROW}`,
      response,
    );
  });
});
