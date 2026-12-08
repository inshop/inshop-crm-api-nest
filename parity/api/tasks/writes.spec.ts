import { defineWrites } from '../project/writes.ts';
import type { WriteCase } from '../project/writes.ts';
import { VALID_TASK, tasks } from './resource.ts';

const TOO_LONG = 'x'.repeat(256);
// The snapshot holds 90 tasks, so the first create gets id 91.
const NEW = 91;

const invalid = (title: string, change: object): WriteCase[] => [
  {
    title: `create ${title}`,
    method: 'POST',
    body: { ...VALID_TASK, ...change },
  },
  {
    title: `update ${title}`,
    method: 'PUT',
    id: NEW,
    body: { ...VALID_TASK, ...change },
  },
];

// The fixed clock is 2024-01-15 10:00, so the valid deadline is the day of it.
defineWrites(tasks, [
  { title: 'create', method: 'POST', body: VALID_TASK },
  { title: 'create', method: 'POST', body: VALID_TASK, asRole: true },
  {
    title: 'create with a deadline the day before the clock',
    method: 'POST',
    body: { ...VALID_TASK, deadline: '2024-01-14' },
  },
  {
    title: 'create with a deadline the day after the clock',
    method: 'POST',
    body: { ...VALID_TASK, deadline: '2024-01-16' },
  },
  {
    title: 'create with a deadline as a date and time',
    method: 'POST',
    body: { ...VALID_TASK, deadline: '2024-01-15T23:59:59+00:00' },
  },
  {
    title: 'create with only the required fields',
    method: 'POST',
    body: {
      name: 'Minimal',
      deadline: '2024-01-15',
      project: '/projects/1',
      status: '/task_statuses/1',
    },
  },
  { title: 'create without a body', method: 'POST', body: {} },
  ...invalid('without a name', { name: undefined }),
  ...invalid('without a project', { project: undefined }),
  ...invalid('without a deadline', { deadline: undefined }),
  ...invalid('without a status', { status: undefined }),
  ...invalid('with a blank name', { name: '' }),
  ...invalid('with a null name', { name: null }),
  ...invalid('with a number as name', { name: 5 }),
  ...invalid('with 256 characters', { name: TOO_LONG }),
  ...invalid('with a malformed deadline', { deadline: 'tomorrow' }),
  ...invalid('with a number as deadline', { deadline: 5 }),
  ...invalid('with an impossible deadline', { deadline: '2024-13-45' }),
  ...invalid('with an unknown project', { project: '/projects/9999' }),
  ...invalid('with an unknown status', { status: '/task_statuses/9999' }),
  ...invalid('with an unknown assignee', { assignee: '/users/9999' }),
  ...invalid('with a text as time estimated', { timeEstimated: 'long' }),
  ...invalid('with a text as time spent', { timeSpent: 'long' }),
  {
    title: 'update',
    method: 'PUT',
    id: NEW,
    body: { ...VALID_TASK, name: 'Renamed' },
  },
  {
    title: 'update',
    method: 'PUT',
    id: NEW + 1,
    body: { name: 'Renamed' },
    asRole: true,
  },
  {
    title: 'update the deadline to the day before the clock',
    method: 'PUT',
    id: NEW,
    body: { deadline: '2024-01-14' },
  },
  { title: 'update an unknown id', method: 'PUT', id: 9999, body: VALID_TASK },
  { title: 'patch', method: 'PATCH', id: NEW, body: { name: 'Patched' } },
  { title: 'delete', method: 'DELETE', id: NEW },
  { title: 'delete', method: 'DELETE', id: NEW + 1, asRole: true },
  { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
]);
