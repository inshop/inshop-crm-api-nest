import { pagesOf, recordGet } from '../document/golden.ts';
import { uploadSample } from '../document/writes.ts';

const AREA = 'files';
const COLLECTION = '[P:api:GET /files.{_format}]';
const PAGE_SIZE = 10;
const LIST = `/files?itemsPerPage=${String(PAGE_SIZE)}`;

// The snapshot holds 20 files, two pages of 10; one upload makes a third page.
beforeAll(async () => {
  const response = await uploadSample('sample.txt', 'text/plain');
  expect(response.status).toBe(201);
});

describe('files pagination', () => {
  it(`uploaded files first page ${COLLECTION}`, async () => {
    const { first } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `uploaded files first page ${COLLECTION}`,
      `${LIST}&page=${String(first)}`,
    );
  });

  it(`uploaded files middle page ${COLLECTION}`, async () => {
    const { middle } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `uploaded files middle page ${COLLECTION}`,
      `${LIST}&page=${String(middle)}`,
    );
  });

  it(`uploaded files last page ${COLLECTION}`, async () => {
    const { last } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `uploaded files last page ${COLLECTION}`,
      `${LIST}&page=${String(last)}`,
    );
  });

  it(`uploaded files page past the last ${COLLECTION}`, async () => {
    const { past } = await pagesOf(LIST);
    await recordGet(
      AREA,
      `uploaded files page past the last ${COLLECTION}`,
      `${LIST}&page=${String(past)}`,
    );
  });
});
