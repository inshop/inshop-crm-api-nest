import { defineWrites } from '../project/writes.ts';
import type { WriteCase } from '../project/writes.ts';
import { roles } from './resource.ts';

const MODULE = '/modules/19';
const TOO_LONG = 'x'.repeat(256);
const POLISH = { 'accept-language': 'pl' };

/** Bodies the legacy refuses, each recorded in English and once more in Polish. */
const INVALID: { title: string; method: 'POST' | 'PUT'; body: unknown }[] = [
  {
    title: 'create without a name',
    method: 'POST',
    body: { role: 'ROLE_X', module: MODULE },
  },
  {
    title: 'create with a blank name',
    method: 'POST',
    body: { name: '', role: 'ROLE_X', module: MODULE },
  },
  {
    title: 'create with a null name',
    method: 'POST',
    body: { name: null, role: 'ROLE_X', module: MODULE },
  },
  {
    title: 'create with a number as name',
    method: 'POST',
    body: { name: 5, role: 'ROLE_X', module: MODULE },
  },
  {
    title: 'create with 256 characters as name',
    method: 'POST',
    body: { name: TOO_LONG, role: 'ROLE_X', module: MODULE },
  },
  {
    title: 'create without a role',
    method: 'POST',
    body: { name: 'Created', module: MODULE },
  },
  {
    title: 'create with a blank role',
    method: 'POST',
    body: { name: 'Created', role: '', module: MODULE },
  },
  {
    title: 'create without a module',
    method: 'POST',
    body: { name: 'Created', role: 'ROLE_X' },
  },
  {
    title: 'create with a null module',
    method: 'POST',
    body: { name: 'Created', role: 'ROLE_X', module: null },
  },
  {
    title: 'create with an unknown module',
    method: 'POST',
    body: { name: 'Created', role: 'ROLE_X', module: '/modules/9999' },
  },
  { title: 'create with an empty body', method: 'POST', body: {} },
  { title: 'update with a blank name', method: 'PUT', body: { name: '' } },
  { title: 'update with a blank role', method: 'PUT', body: { role: '' } },
  { title: 'update with a null module', method: 'PUT', body: { module: null } },
];

const invalid = (id: number): WriteCase[] =>
  INVALID.flatMap(({ title, method, body }) => {
    const write = { method, body, ...(method === 'PUT' ? { id } : {}) };
    return [
      { title, ...write },
      { title: `${title} in Polish`, ...write, headers: POLISH },
    ];
  });

// The snapshot holds 91 roles, so the first create gets id 92. Rows 1-91 are used by the logins and are never deleted.
const cases: WriteCase[] = [
  {
    title: 'create',
    method: 'POST',
    body: { name: 'Created', role: 'ROLE_PARITY_ONE', module: MODULE },
  },
  {
    title: 'create',
    method: 'POST',
    body: { name: 'Created', role: 'ROLE_PARITY_TWO', module: MODULE },
    asRole: true,
  },
  {
    title: 'create with a duplicate role',
    method: 'POST',
    body: { name: 'Again', role: 'ROLE_PARITY_ONE', module: MODULE },
  },
  ...invalid(92),
  {
    title: 'update',
    method: 'PUT',
    id: 92,
    body: { name: 'Renamed', role: 'ROLE_PARITY_ONE', module: MODULE },
  },
  {
    title: 'update',
    method: 'PUT',
    id: 93,
    body: { name: 'Renamed', role: 'ROLE_PARITY_TWO', module: MODULE },
    asRole: true,
  },
  {
    title: 'update an unknown id',
    method: 'PUT',
    id: 9999,
    body: { name: 'Renamed', role: 'ROLE_PARITY_NONE', module: MODULE },
  },
  { title: 'patch', method: 'PATCH', id: 92, body: { name: 'Patched' } },
  {
    title: 'patch an unknown id',
    method: 'PATCH',
    id: 9999,
    body: { name: 'Patched' },
  },
  { title: 'delete', method: 'DELETE', id: 92 },
  { title: 'delete', method: 'DELETE', id: 93, asRole: true },
  { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
];

defineWrites(roles, cases);
