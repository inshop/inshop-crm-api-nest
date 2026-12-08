import { matchesGolden } from '../client/golden.ts';
import { fillCollection } from '../client/pages.ts';
import { send } from '../client/send.ts';
import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';

const AREA = 'contacts';
const PATH = '/contacts';
const ROW = '[P:api:GET /contacts.{_format}]';
const PAGE_SIZE = 3;
const LAST_PAGE = 8;

async function demoToken(): Promise<string> {
  return (await loginAsGroup('Demo')).token;
}

async function get(query: string, token?: string): Promise<Response> {
  return send(`${PATH}?${query}`, token ?? (await demoToken()));
}

describe('contacts collection', () => {
  // The table holds 20 fixture rows: 22 rows make eight pages of three, the last one partial.
  beforeAll(async () => {
    await fillCollection(PATH, await demoToken(), 22, (index) => ({
      value: `filled-${String(index)}@example.com`,
      contactType: '/contact_types/2',
      client: '/clients/1',
    }));
  });

  it(`list as group Demo ${ROW}`, async () => {
    await matchesGolden(AREA, `list as group Demo ${ROW}`, await get(''));
  });

  it(`list as role ROLE_CONTACT_LIST ${ROW}`, async () => {
    const { token } = await loginAsRole('ROLE_CONTACT_LIST');
    await matchesGolden(
      AREA,
      `list as role ROLE_CONTACT_LIST ${ROW}`,
      await get('', token),
    );
  });

  it.each([
    ['first page', 1],
    ['middle page', 4],
    ['last page', LAST_PAGE],
    ['page past the last', LAST_PAGE + 1],
  ])(`list %s ${ROW}`, async (name, page) => {
    const title = `list ${name} ${ROW}`;
    const response = await get(
      `itemsPerPage=${String(PAGE_SIZE)}&page=${String(page)}`,
    );
    await matchesGolden(AREA, title, response);
  });

  it.each([
    ['filter id', 'id=2'],
    ['filter several ids', 'id[]=2&id[]=3'],
    ['filter contact type name', 'contactType.name=Phone'],
    ['search value', 'value=gmail'],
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
    ['order id descending', 'order[id]=desc'],
    ['order value ascending', 'order[value]=asc'],
    ['order value descending', 'order[value]=desc'],
    ['order contact type name ascending', 'order[contactType.name]=asc'],
    ['order contact type name descending', 'order[contactType.name]=desc'],
    ['order createdAt ascending', 'order[createdAt]=asc'],
    ['order updatedAt descending', 'order[updatedAt]=desc'],
  ])(`list %s ${ROW}`, async (name, query) => {
    await matchesGolden(AREA, `list ${name} ${ROW}`, await get(query));
  });

  it(`list filter, search, order and page combined ${ROW}`, async () => {
    const response = await get(
      'contactType.name=Mobile&value=e&createdAt[after]=2024-01-15T10:00:00&order[value]=asc&itemsPerPage=2&page=2',
    );
    await matchesGolden(
      AREA,
      `list filter, search, order and page combined ${ROW}`,
      response,
    );
  });
});
