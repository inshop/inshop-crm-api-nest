import { loginAsRole } from '../../harness/auth/login.ts';
import { recordGet } from '../document/golden.ts';

const AREA = 'files';
const COLLECTION = '[P:api:GET /files.{_format}]';
const ITEM = '[P:api:GET /files/{id}.{_format}][P:entity:File]';

// The File resource declares no filter, sort or search: each parameter must change nothing.
const UNDECLARED = [
  { label: 'search by id is not declared', query: 'id=5' },
  { label: 'search by original name is not declared', query: 'originalName=a' },
  { label: 'sort by id ascending is not declared', query: 'order[id]=asc' },
  {
    label: 'filter by creation date is not declared',
    query: 'createdAt[before]=2024-01-14',
  },
  {
    label: 'combined filter sort search page',
    query:
      'originalName=a&order[id]=asc&createdAt[after]=2024-01-01&itemsPerPage=5&page=2',
  },
];

describe('files reads', () => {
  it(`collection of the snapshot ${COLLECTION}`, async () => {
    await recordGet(AREA, `collection of the snapshot ${COLLECTION}`, '/files');
  });

  it(`collection past the last page ${COLLECTION}`, async () => {
    await recordGet(
      AREA,
      `collection past the last page ${COLLECTION}`,
      '/files?page=2',
    );
  });

  for (const probe of UNDECLARED) {
    it(`collection ${probe.label} ${COLLECTION}`, async () => {
      await recordGet(
        AREA,
        `collection ${probe.label} ${COLLECTION}`,
        `/files?${probe.query}`,
      );
    });
  }

  it(`item ${ITEM}`, async () => {
    await recordGet(AREA, `item ${ITEM}`, '/files/1');
  });

  it(`item of an unknown id ${ITEM}`, async () => {
    await recordGet(AREA, `item of an unknown id ${ITEM}`, '/files/99999');
  });

  it(`collection as ROLE_FILE_LIST ${COLLECTION}`, async () => {
    await recordGet(
      AREA,
      `collection as ROLE_FILE_LIST ${COLLECTION}`,
      '/files',
      () => loginAsRole('ROLE_FILE_LIST'),
    );
  });

  it(`item as ROLE_FILE_SHOW ${ITEM}`, async () => {
    await recordGet(AREA, `item as ROLE_FILE_SHOW ${ITEM}`, '/files/1', () =>
      loginAsRole('ROLE_FILE_SHOW'),
    );
  });
});
