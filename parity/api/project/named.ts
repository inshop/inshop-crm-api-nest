import { dateFilters, sortQueries } from './reads.ts';
import type { Reads } from './reads.ts';
import type { WriteCase } from './writes.ts';

const FIRST_AT_255 = 'x'.repeat(255);
const TOO_LONG = 'x'.repeat(256);

/** The reads of a resource made of a name and the shared audit columns: labels and the three dictionaries. */
export function nameReads(
  options: Pick<Reads, 'total' | 'itemId' | 'seed'> & {
    /** A name part that matches a few rows. */
    narrow: string;
    /** A name part that matches every row. */
    broad: string;
    /** The instant the date filters compare against. */
    date: string;
  },
): Reads {
  const { narrow, broad, date, ...rest } = options;
  return {
    ...rest,
    pageSize: 1,
    filters: [
      `id=${String(options.itemId)}`,
      'id[]=1&id[]=2',
      `name=${narrow}`,
      ...dateFilters('createdAt', date),
      ...dateFilters('updatedAt', date),
    ],
    sorts: sortQueries(['id', 'name', 'createdAt', 'updatedAt']),
    combined: `id[]=1&id[]=2&id[]=3&name=${broad}&order[name]=desc`,
  };
}

/**
 * The writes of a resource that has only a name: every validation error, then success as Demo and as the role.
 * `newId` is the id the first create gets; `usedId` is a row other tables still point at, when there is one.
 */
export function nameWrites(newId: number, usedId?: number): WriteCase[] {
  const second = newId + 1;
  return [
    { title: 'create', method: 'POST', body: { name: 'Created' } },
    {
      title: 'create',
      method: 'POST',
      body: { name: 'Created' },
      asRole: true,
    },
    {
      title: 'create with 255 characters',
      method: 'POST',
      body: { name: FIRST_AT_255 },
    },
    { title: 'create without a name', method: 'POST', body: {} },
    { title: 'create with a blank name', method: 'POST', body: { name: '' } },
    { title: 'create with a null name', method: 'POST', body: { name: null } },
    {
      title: 'create with a number as name',
      method: 'POST',
      body: { name: 5 },
    },
    {
      title: 'create with 256 characters',
      method: 'POST',
      body: { name: TOO_LONG },
    },
    { title: 'update', method: 'PUT', id: newId, body: { name: 'Renamed' } },
    {
      title: 'update',
      method: 'PUT',
      id: second,
      body: { name: 'Renamed' },
      asRole: true,
    },
    { title: 'update without a name', method: 'PUT', id: newId, body: {} },
    {
      title: 'update with a blank name',
      method: 'PUT',
      id: newId,
      body: { name: '' },
    },
    {
      title: 'update with a number as name',
      method: 'PUT',
      id: newId,
      body: { name: 5 },
    },
    {
      title: 'update with 256 characters',
      method: 'PUT',
      id: newId,
      body: { name: TOO_LONG },
    },
    {
      title: 'update an unknown id',
      method: 'PUT',
      id: 9999,
      body: { name: 'Renamed' },
    },
    { title: 'patch', method: 'PATCH', id: newId, body: { name: 'Patched' } },
    ...(usedId === undefined
      ? []
      : [
          {
            title: 'delete a row that is in use',
            method: 'DELETE',
            id: usedId,
          } as const,
        ]),
    { title: 'delete', method: 'DELETE', id: newId },
    { title: 'delete', method: 'DELETE', id: second, asRole: true },
    { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
  ];
}
