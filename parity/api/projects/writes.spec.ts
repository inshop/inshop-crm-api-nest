import { defineWrites } from '../project/writes.ts';
import type { WriteCase } from '../project/writes.ts';
import { VALID_PROJECT, projects } from './resource.ts';

const TOO_LONG = 'x'.repeat(256);
// The snapshot holds 30 projects, so the first create gets id 31.
const NEW = 31;

const invalid = (title: string, change: object): WriteCase[] => [
  {
    title: `create ${title}`,
    method: 'POST',
    body: { ...VALID_PROJECT, ...change },
  },
  {
    title: `update ${title}`,
    method: 'PUT',
    id: NEW,
    body: { ...VALID_PROJECT, ...change },
  },
];

defineWrites(projects, [
  { title: 'create', method: 'POST', body: VALID_PROJECT },
  { title: 'create', method: 'POST', body: VALID_PROJECT, asRole: true },
  { title: 'create without a body', method: 'POST', body: {} },
  ...invalid('without a name', { name: undefined }),
  ...invalid('without a client', { client: undefined }),
  ...invalid('without a status', { status: undefined }),
  ...invalid('without a type', { type: undefined }),
  ...invalid('with a blank name', { name: '' }),
  ...invalid('with a null name', { name: null }),
  ...invalid('with a number as name', { name: 5 }),
  ...invalid('with 256 characters', { name: TOO_LONG }),
  ...invalid('with a number as description', { description: 5 }),
  ...invalid('with an unknown client', { client: '/clients/9999' }),
  ...invalid('with an unknown status', { status: '/project_statuses/9999' }),
  ...invalid('with an unknown type', { type: '/project_types/9999' }),
  ...invalid('with a client that is no IRI', { client: 'one' }),
  {
    title: 'update',
    method: 'PUT',
    id: NEW,
    body: { ...VALID_PROJECT, name: 'Renamed' },
  },
  {
    title: 'update',
    method: 'PUT',
    id: NEW + 1,
    body: { name: 'Renamed' },
    asRole: true,
  },
  {
    title: 'update an unknown id',
    method: 'PUT',
    id: 9999,
    body: VALID_PROJECT,
  },
  { title: 'patch', method: 'PATCH', id: NEW, body: { name: 'Patched' } },
  { title: 'delete a project that has tasks', method: 'DELETE', id: 1 },
  { title: 'delete', method: 'DELETE', id: NEW },
  { title: 'delete', method: 'DELETE', id: NEW + 1, asRole: true },
  { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
]);
