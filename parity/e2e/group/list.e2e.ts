import { rowIds } from '../../harness/golden/rows.ts';
import { filterBy, goToPage, openList, sortBy } from '../admin/list.ts';
import { test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { seedGroups } from './seed.ts';

const SCREEN = 'group';
const PATH = '/group';
const RESOURCE = 'groups';
// The list shows 30 rows a page, so the pagination tests need more groups than that.
const FULL_PAGES = 35;
const FEW = 5;

const FILTERS = [
  { column: 'id', state: 'filter-id', value: '3' },
  { column: 'name', state: 'filter-name', value: 'Group 1' },
  { column: 'isActive', state: 'filter-is-active', value: 'true' },
  // The legacy admin sends the date of the fixed clock whatever is typed, so the value is only a placeholder.
  {
    column: 'columnCreatedAt',
    state: 'filter-created-at',
    value: '2024-02-01',
  },
  {
    column: 'columnUpdatedAt',
    state: 'filter-updated-at',
    value: '2024-02-01',
  },
];

const SORTS = [
  { heading: 'ID', state: 'id' },
  { heading: 'Name', state: 'name' },
  { heading: 'Is active', state: 'is-active' },
  { heading: 'Created at', state: 'created-at' },
  { heading: 'Updated at', state: 'updated-at' },
];

test.describe('group screen list', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:group:list-full] fixture and added groups', async ({
    page,
    captureState,
  }) => {
    await seedGroups(FEW);
    await openList(page, PATH, RESOURCE);
    await captureState(SCREEN, 'list-full', rowIds(test.info().title));
  });

  for (const { column, state, value } of FILTERS) {
    test(`[P:screen:group:filter] filter by ${column}`, async ({
      page,
      captureState,
    }) => {
      await seedGroups(FEW);
      await openList(page, PATH, RESOURCE);
      await filterBy(page, RESOURCE, column, value);
      await captureState(SCREEN, state, rowIds(test.info().title));
    });
  }

  test('[P:screen:group:filter] filter with no match', async ({
    page,
    captureState,
  }) => {
    await seedGroups(FEW);
    await openList(page, PATH, RESOURCE);
    await filterBy(page, RESOURCE, 'name', 'no such group');
    await captureState(SCREEN, 'filter-no-match', rowIds(test.info().title));
  });

  for (const { heading, state } of SORTS) {
    for (const direction of ['asc', 'desc'] as const) {
      test(`[P:screen:group:sort] sort by ${heading} ${direction}`, async ({
        page,
        captureState,
      }) => {
        await seedGroups(FEW);
        await openList(page, PATH, RESOURCE);
        await sortBy(page, RESOURCE, heading, direction);
        await captureState(
          SCREEN,
          `sort-${state}-${direction}`,
          rowIds(test.info().title),
        );
      });
    }
  }

  test('[P:screen:group:pagination] page 2', async ({ page, captureState }) => {
    await seedGroups(FULL_PAGES);
    await openList(page, PATH, RESOURCE);
    await goToPage(page, RESOURCE, 2);
    await captureState(SCREEN, 'pagination-page-2', rowIds(test.info().title));
  });

  test('[P:screen:group:filter] [P:screen:group:sort] [P:screen:group:pagination] filter, sort and page together', async ({
    page,
    captureState,
  }) => {
    await seedGroups(FULL_PAGES);
    await openList(page, PATH, RESOURCE);
    await filterBy(page, RESOURCE, 'name', 'Group');
    await sortBy(page, RESOURCE, 'Name', 'desc');
    await goToPage(page, RESOURCE, 2);
    await captureState(SCREEN, 'combined', rowIds(test.info().title));
  });
});
