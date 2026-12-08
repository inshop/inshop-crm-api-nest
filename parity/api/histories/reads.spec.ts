import { loginAsRole } from '../../harness/auth/login.ts';
import { pagesOf, recordGet } from '../document/golden.ts';

const AREA = 'histories';
const COLLECTION = '[P:api:GET /histories.{_format}]';
const ENTITY = '[P:api:GET /histories/{entity}/{entityId}]';
const ITEM = '[P:api:GET /histories/{id}.{_format}][P:entity:History]';
const LIST = '/histories?itemsPerPage=20';

// One entry per filter, sort and search the History resource declares.
const PROBES = [
  { label: 'search id exact', query: 'id=100' },
  { label: 'search id list', query: 'id[]=100&id[]=101' },
  { label: 'search action partial', query: 'action=creat' },
  { label: 'search object id partial', query: 'objectId=1' },
  { label: 'search object class partial', query: 'objectClass=document' },
  { label: 'search username partial', query: 'username=dem' },
  { label: 'filter loggedAt after', query: 'loggedAt[after]=2024-01-15' },
  { label: 'filter loggedAt before', query: 'loggedAt[before]=2024-01-14' },
  {
    label: 'filter loggedAt strictly after',
    query: 'loggedAt[strictly_after]=2024-01-15T10:00:00',
  },
  {
    label: 'filter loggedAt strictly before',
    query: 'loggedAt[strictly_before]=2024-01-16',
  },
  {
    label: 'filter createdAt is not declared on a column',
    query: 'createdAt[after]=2024-01-15',
  },
  { label: 'sort id ascending', query: 'order[id]=asc' },
  { label: 'sort action ascending', query: 'order[action]=asc' },
  { label: 'sort object id descending', query: 'order[objectId]=desc' },
  { label: 'sort object class ascending', query: 'order[objectClass]=asc' },
  { label: 'sort username descending', query: 'order[username]=desc' },
  { label: 'sort loggedAt ascending', query: 'order[loggedAt]=asc' },
  {
    label: 'combined filter sort search page',
    query:
      'objectClass=document&loggedAt[after]=2024-01-01&order[id]=asc&itemsPerPage=5&page=2',
  },
];

describe('histories reads', () => {
  it(`collection first page ${COLLECTION}`, async () => {
    const { first } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `collection first page ${COLLECTION}`,
      `${LIST}&page=${String(first)}`,
    );
  });

  it(`collection middle page ${COLLECTION}`, async () => {
    const { middle } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `collection middle page ${COLLECTION}`,
      `${LIST}&page=${String(middle)}`,
    );
  });

  it(`collection last page ${COLLECTION}`, async () => {
    const { last } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `collection last page ${COLLECTION}`,
      `${LIST}&page=${String(last)}`,
    );
  });

  it(`collection page past the last ${COLLECTION}`, async () => {
    const { past } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `collection page past the last ${COLLECTION}`,
      `${LIST}&page=${String(past)}`,
    );
  });

  for (const probe of PROBES) {
    it(`collection ${probe.label} ${COLLECTION}`, async () => {
      const path = probe.query.includes('itemsPerPage')
        ? `/histories?${probe.query}`
        : `/histories?itemsPerPage=5&${probe.query}`;
      await recordGet(AREA, `collection ${probe.label} ${COLLECTION}`, path);
    });
  }

  // No group of the snapshot holds ROLE_HISTORY_SHOW, so the legacy denies the item to everyone.
  it(`item is denied to every user ${ITEM}`, async () => {
    await recordGet(
      AREA,
      `item is denied to every user ${ITEM}`,
      '/histories/153',
    );
  });

  it(`item of an unknown id ${ITEM}`, async () => {
    await recordGet(AREA, `item of an unknown id ${ITEM}`, '/histories/99999');
  });

  it(`entity history of a document ${ENTITY}`, async () => {
    await recordGet(
      AREA,
      `entity history of a document ${ENTITY}`,
      '/histories/Document/1',
    );
  });

  it(`entity history of a file ${ENTITY}`, async () => {
    await recordGet(
      AREA,
      `entity history of a file ${ENTITY}`,
      '/histories/File/7',
    );
  });

  it(`entity history of an unknown entity name ${ENTITY}`, async () => {
    await recordGet(
      AREA,
      `entity history of an unknown entity name ${ENTITY}`,
      '/histories/Nope/1',
    );
  });

  it(`entity history of an unknown id ${ENTITY}`, async () => {
    await recordGet(
      AREA,
      `entity history of an unknown id ${ENTITY}`,
      '/histories/Document/99999',
    );
  });

  it(`collection as ROLE_HISTORY_LIST ${COLLECTION}`, async () => {
    await recordGet(
      AREA,
      `collection as ROLE_HISTORY_LIST ${COLLECTION}`,
      '/histories?itemsPerPage=5',
      () => loginAsRole('ROLE_HISTORY_LIST'),
    );
  });

  it(`entity history as ROLE_HISTORY_LIST ${ENTITY}`, async () => {
    await recordGet(
      AREA,
      `entity history as ROLE_HISTORY_LIST ${ENTITY}`,
      '/histories/Document/1',
      () => loginAsRole('ROLE_HISTORY_LIST'),
    );
  });
});
