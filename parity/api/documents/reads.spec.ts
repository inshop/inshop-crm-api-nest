import { loginAsRole } from '../../harness/auth/login.ts';
import { pagesOf, recordGet } from '../document/golden.ts';

const AREA = 'documents';
const COLLECTION = '[P:api:GET /documents.{_format}]';
const ITEM = '[P:api:GET /documents/{id}.{_format}][P:entity:Document]';
const FILES = '[P:api:GET /documents/{id}/files.{_format}]';
const PAGE_SIZE = 10;
const LIST = `/documents?itemsPerPage=${String(PAGE_SIZE)}`;

// One entry per filter, sort and search the Document resource declares.
const PROBES = [
  { label: 'search id exact', query: 'id=5' },
  { label: 'search name partial', query: 'name=Green' },
  { label: 'search client by iri', query: 'client=/clients/1' },
  { label: 'search client by id', query: 'client=1' },
  { label: 'filter createdAt after', query: 'createdAt[after]=2024-01-15' },
  { label: 'filter createdAt before', query: 'createdAt[before]=2024-01-14' },
  {
    label: 'filter createdAt strictly after',
    query: 'createdAt[strictly_after]=2024-01-15T10:00:00',
  },
  {
    label: 'filter createdAt strictly before',
    query: 'createdAt[strictly_before]=2024-01-16',
  },
  { label: 'filter updatedAt after', query: 'updatedAt[after]=2024-01-15' },
  { label: 'filter updatedAt before', query: 'updatedAt[before]=2024-01-14' },
  {
    label: 'filter updatedAt strictly after',
    query: 'updatedAt[strictly_after]=2024-01-15T10:00:00',
  },
  {
    label: 'filter updatedAt strictly before',
    query: 'updatedAt[strictly_before]=2024-01-16',
  },
  { label: 'search id list', query: 'id[]=3&id[]=4' },
  {
    label: 'search client list',
    query: 'client[]=/clients/1&client[]=/clients/2',
  },
  { label: 'sort id ascending', query: 'order[id]=asc' },
  { label: 'sort name ascending', query: 'order[name]=asc' },
  { label: 'sort name descending', query: 'order[name]=desc' },
  { label: 'sort client ascending', query: 'order[client]=asc' },
  { label: 'sort createdAt descending', query: 'order[createdAt]=desc' },
  { label: 'sort updatedAt ascending', query: 'order[updatedAt]=asc' },
  {
    label: 'combined filter sort search page',
    query:
      'name=e&createdAt[after]=2024-01-01&order[name]=asc&itemsPerPage=5&page=2',
  },
];

describe('documents reads', () => {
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

  it(`collection with the default page size ${COLLECTION}`, async () => {
    await recordGet(
      AREA,
      `collection with the default page size ${COLLECTION}`,
      '/documents',
    );
  });

  for (const probe of PROBES) {
    it(`collection ${probe.label} ${COLLECTION}`, async () => {
      const path = probe.query.includes('itemsPerPage')
        ? `/documents?${probe.query}`
        : `/documents?itemsPerPage=5&${probe.query}`;
      await recordGet(AREA, `collection ${probe.label} ${COLLECTION}`, path);
    });
  }

  it(`item ${ITEM}`, async () => {
    await recordGet(AREA, `item ${ITEM}`, '/documents/1');
  });

  it(`item of an unknown id ${ITEM}`, async () => {
    await recordGet(AREA, `item of an unknown id ${ITEM}`, '/documents/99999');
  });

  it(`files of a document with files ${FILES}`, async () => {
    await recordGet(
      AREA,
      `files of a document with files ${FILES}`,
      '/documents/1/files',
    );
  });

  it(`files of an unknown document ${FILES}`, async () => {
    await recordGet(
      AREA,
      `files of an unknown document ${FILES}`,
      '/documents/99999/files',
    );
  });

  it(`collection as ROLE_DOCUMENT_LIST ${COLLECTION}`, async () => {
    await recordGet(
      AREA,
      `collection as ROLE_DOCUMENT_LIST ${COLLECTION}`,
      '/documents?itemsPerPage=5',
      () => loginAsRole('ROLE_DOCUMENT_LIST'),
    );
  });

  it(`item as ROLE_DOCUMENT_SHOW ${ITEM}`, async () => {
    await recordGet(
      AREA,
      `item as ROLE_DOCUMENT_SHOW ${ITEM}`,
      '/documents/1',
      () => loginAsRole('ROLE_DOCUMENT_SHOW'),
    );
  });

  it(`files as ROLE_DOCUMENT_SHOW ${FILES}`, async () => {
    await recordGet(
      AREA,
      `files as ROLE_DOCUMENT_SHOW ${FILES}`,
      '/documents/1/files',
      () => loginAsRole('ROLE_DOCUMENT_SHOW'),
    );
  });
});
