import { defineWrites } from '../project/writes.ts';
import type { WriteCase } from '../project/writes.ts';
import { VALID_USER, users } from './resource.ts';

const TOO_LONG = 'x'.repeat(256);
const PL = { 'accept-language': 'pl' };

// Ids follow the order of the cases. The snapshot holds the demo user (id 1),
// which holds every role, so no role login inserts a user. The first create
// gets id 2 and the second id 3. Keep the order.
const FIRST = 2;
const SECOND = 3;

/** One invalid body, as a create and as an update, in English and in Polish. */
const invalid = (title: string, change: object): WriteCase[] =>
  [
    { headers: undefined, suffix: '' },
    { headers: PL, suffix: ' in Polish' },
  ].flatMap(({ headers, suffix }) => [
    {
      title: `create ${title}${suffix}`,
      method: 'POST' as const,
      body: { ...VALID_USER, ...change },
      headers,
    },
    {
      title: `update ${title}${suffix}`,
      method: 'PUT' as const,
      id: FIRST,
      body: { ...VALID_USER, ...change },
      headers,
    },
  ]);

defineWrites(users, [
  { title: 'create', method: 'POST', body: VALID_USER },
  {
    title: 'create',
    method: 'POST',
    body: {
      ...VALID_USER,
      username: 'role@example.com',
      email: 'role@example.com',
    },
    asRole: true,
  },
  { title: 'create without a body', method: 'POST', body: {} },
  ...invalid('without a username', { username: undefined }),
  ...invalid('without a name', { name: undefined }),
  ...invalid('without a language', { language: undefined }),
  ...invalid('with a blank username', { username: '' }),
  ...invalid('with a blank name', { name: '' }),
  ...invalid('with a username that is no email', { username: 'plain' }),
  ...invalid('with 256 characters as name', { name: TOO_LONG }),
  ...invalid('with 256 characters as username', {
    username: `${TOO_LONG}@example.com`,
  }),
  ...invalid('with a duplicate username', { username: 'demo' }),
  ...invalid('with a duplicate email', { email: 'demo' }),
  ...invalid('with an unknown group', { groups: ['/groups/9999'] }),
  ...invalid('with a group that is no IRI', { groups: ['one'] }),
  ...invalid('with an unknown language', { language: '/languages/9999' }),
  {
    title: 'update',
    method: 'PUT',
    id: FIRST,
    body: { ...VALID_USER, name: 'Renamed' },
  },
  {
    title: 'update',
    method: 'PUT',
    id: SECOND,
    body: {
      ...VALID_USER,
      username: 'role@example.com',
      email: 'role@example.com',
      name: 'Renamed by role',
    },
    asRole: true,
  },
  {
    title: 'change the password',
    method: 'PUT',
    id: FIRST,
    body: { ...VALID_USER, plainPassword: 'Another-456' },
  },
  {
    title: 'update an unknown id',
    method: 'PUT',
    id: 9999,
    body: VALID_USER,
  },
  {
    title: 'update an unknown id in Polish',
    method: 'PUT',
    id: 9999,
    body: VALID_USER,
    headers: PL,
  },
  { title: 'patch', method: 'PATCH', id: FIRST, body: { name: 'Patched' } },
  { title: 'delete', method: 'DELETE', id: SECOND, asRole: true },
  { title: 'delete', method: 'DELETE', id: FIRST },
  { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
]);
