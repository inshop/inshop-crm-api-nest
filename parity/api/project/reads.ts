import { matchesGolden } from './golden.ts';
import { send } from './requests.ts';
import { actorFor, actorName, collectionRow, itemRow } from './resource.ts';
import type { Resource } from './resource.ts';

/** Rows per page of the filter, sort and combined requests: small enough to keep goldens short. */
const LIST_SIZE = 5;

export interface Reads {
  /** How many rows the collection holds once `seed` has run. */
  total: number;
  /** Rows per page of the pagination requests. */
  pageSize: number;
  /** An id that exists once `seed` has run. */
  itemId: number;
  /** Query strings, one request each, for every filter and search the resource declares. */
  filters: string[];
  /** Query strings, one request each, for every sort the resource declares. */
  sorts: string[];
  /** One query string that combines a filter, a sort and a search; a page is added to it. */
  combined: string;
  /** Rows to create through the API before the reads. */
  seed?: () => Promise<void>;
}

/** The four range filters API Platform declares on a date property. */
export function dateFilters(property: string, value: string): string[] {
  return ['before', 'strictly_before', 'after', 'strictly_after'].map(
    (operator) => `${property}[${operator}]=${encodeURIComponent(value)}`,
  );
}

/** Both directions of every sort property. */
export function sortQueries(properties: string[]): string[] {
  return properties.flatMap((property) => [
    `order[${property}]=asc`,
    `order[${property}]=desc`,
  ]);
}

function pagination(reads: Reads): { name: string; page: number }[] {
  const last = Math.ceil(reads.total / reads.pageSize);
  return [
    { name: 'first page', page: 1 },
    { name: 'middle page', page: Math.ceil(last / 2) },
    { name: 'last page', page: last },
    { name: 'page past the last', page: last + 1 },
  ];
}

function defineCollection(resource: Resource, reads: Reads): void {
  const row = collectionRow(resource, 'GET');
  const list = async (
    title: string,
    query: string,
    action?: 'LIST',
  ): Promise<void> => {
    const actor = await actorFor(resource, action);
    const separator = query === '' ? '' : '?';
    const response = await send(
      actor.authorization,
      'GET',
      `${resource.path}${separator}${query}`,
    );
    await matchesGolden(
      resource.area,
      `${title} as ${actor.name} [P:${row}]`,
      response,
    );
  };
  const named = (title: string, query: string, action?: 'LIST'): void => {
    it(`${title} as ${actorName(resource, action)} [P:${row}]`, () =>
      list(title, query, action));
  };

  named('default page', '');
  for (const { name, page } of pagination(reads)) {
    const query = `itemsPerPage=${String(reads.pageSize)}&page=${String(page)}`;
    named(`${name} ${String(page)}`, query);
  }
  named('first page', `itemsPerPage=${String(reads.pageSize)}&page=1`, 'LIST');
  for (const query of reads.filters) {
    named(`filter ${query}`, `${query}&itemsPerPage=${String(LIST_SIZE)}`);
  }
  for (const query of reads.sorts) {
    named(`sort ${query}`, `${query}&itemsPerPage=${String(LIST_SIZE)}`);
  }
  named(
    `combined ${reads.combined}`,
    `${reads.combined}&itemsPerPage=2&page=2`,
  );
}

function defineItem(resource: Resource, itemId: number): void {
  const rows = [itemRow(resource, 'GET'), resource.entityRow];
  const tags = rows.map((row) => `[P:${row}]`).join(' ');
  const unknown = `[P:${itemRow(resource, 'GET')}]`;
  const read = async (
    title: string,
    id: number,
    tag: string,
    action?: 'SHOW',
  ): Promise<void> => {
    const actor = await actorFor(resource, action);
    const response = await send(
      actor.authorization,
      'GET',
      `${resource.path}/${String(id)}`,
    );
    await matchesGolden(
      resource.area,
      `${title} as ${actor.name} ${tag}`,
      response,
    );
  };
  for (const action of [undefined, 'SHOW'] as const) {
    const who = actorName(resource, action);
    it(`item as ${who} ${tags}`, () => read('item', itemId, tags, action));
    it(`unknown item as ${who} ${unknown}`, () =>
      read('unknown item', 9999, unknown, action));
  }
}

/** Collection reads (pagination, filters, sorts, a combined request) and item reads, as Demo and as the granting roles. */
export function defineReads(resource: Resource, reads: Reads): void {
  describe(`${resource.area} reads`, () => {
    beforeAll(async () => {
      await reads.seed?.();
    });
    defineCollection(resource, reads);
    defineItem(resource, reads.itemId);
  });
}

/**
 * Item reads only (the item and an unknown item, as Demo and as the granting role), for a resource with no collection reads.
 * @public Used by the area specs of the sibling tasks; knip does not report it until they merge.
 */
export function defineItemReads(resource: Resource, itemId: number): void {
  describe(`${resource.area} item reads`, () => {
    defineItem(resource, itemId);
  });
}
