import { rowIds } from '../../harness/golden/rows.ts';
import { filterBy, goToPage, openList, sortBy } from '../admin/list.ts';
import { test } from '../harness/fixtures.ts';
import { signInAsGroup } from '../harness/login.ts';
import { seedUsers } from './seed.ts';

const SCREEN = 'user';
const PATH = '/user';
const RESOURCE = 'users';
// The list shows 30 rows a page, so the pagination tests need more users than that.
const FULL_PAGES = 35;
const FEW = 5;

const FILTERS = [
  { column: 'id', state: 'filter-id', value: '3' },
  { column: 'name', state: 'filter-name', value: 'User 0' },
  { column: 'email', state: 'filter-email', value: 'user03' },
  { column: 'groups@@@name', state: 'filter-groups', value: 'Support' },
  { column: 'language@@@name', state: 'filter-language', value: 'German' },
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
  { heading: 'Email', state: 'email' },
  { heading: 'Groups', state: 'groups' },
  { heading: 'Language', state: 'language' },
  { heading: 'Is active', state: 'is-active' },
  { heading: 'Created at', state: 'created-at' },
  { heading: 'Updated at', state: 'updated-at' },
];

test.describe('user screen list', () => {
  test.beforeEach(async ({ page }) => {
    await signInAsGroup(page, 'Demo');
  });

  test('[P:screen:user:list-full] fixture and added users', async ({
    page,
    captureState,
  }) => {
    await seedUsers(FEW);
    await openList(page, PATH, RESOURCE);
    await captureState(SCREEN, 'list-full', rowIds(test.info().title));
  });

  for (const { column, state, value } of FILTERS) {
    test(`[P:screen:user:filter] filter by ${column}`, async ({
      page,
      captureState,
    }) => {
      await seedUsers(FEW);
      await openList(page, PATH, RESOURCE);
      await filterBy(page, RESOURCE, column, value);
      await captureState(SCREEN, state, rowIds(test.info().title));
    });
  }

  test('[P:screen:user:filter] filter with no match', async ({
    page,
    captureState,
  }) => {
    await seedUsers(FEW);
    await openList(page, PATH, RESOURCE);
    await filterBy(page, RESOURCE, 'name', 'no such user');
    await captureState(SCREEN, 'filter-no-match', rowIds(test.info().title));
  });

  for (const { heading, state } of SORTS) {
    for (const direction of ['asc', 'desc'] as const) {
      test(`[P:screen:user:sort] sort by ${heading} ${direction}`, async ({
        page,
        captureState,
      }) => {
        await seedUsers(FEW);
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

  test('[P:screen:user:pagination] page 2', async ({ page, captureState }) => {
    await seedUsers(FULL_PAGES);
    await openList(page, PATH, RESOURCE);
    await goToPage(page, RESOURCE, 2);
    await captureState(SCREEN, 'pagination-page-2', rowIds(test.info().title));
  });

  test('[P:screen:user:filter] [P:screen:user:sort] [P:screen:user:pagination] filter, sort and page together', async ({
    page,
    captureState,
  }) => {
    await seedUsers(FULL_PAGES);
    await openList(page, PATH, RESOURCE);
    await filterBy(page, RESOURCE, 'name', 'User');
    await sortBy(page, RESOURCE, 'Name', 'desc');
    await goToPage(page, RESOURCE, 2);
    await captureState(SCREEN, 'combined', rowIds(test.info().title));
  });
});
