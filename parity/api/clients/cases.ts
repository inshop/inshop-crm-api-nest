import type { Json } from '../../harness/normalise/core.ts';

export const POST = '[P:api:POST /clients.{_format}]';
export const PUT = '[P:api:PUT /clients/{id}.{_format}]';

export const VALID = { name: 'New client', username: 'new.client@example.com' };

/** Validation errors of a create: title and body. */
export const CREATE_INVALID = [
  ['blank name', { ...VALID, name: '' }],
  ['missing name', { username: VALID.username }],
  ['blank username', { ...VALID, username: '' }],
  ['missing username', { name: VALID.name }],
  ['username that is not an email', { ...VALID, username: 'not-an-email' }],
  [
    'username of an existing client',
    { ...VALID, username: 'dwisoky@yahoo.com' },
  ],
] as [string, Json][];

/** Validation errors of an update of client 1: title and body. */
export const UPDATE_INVALID = [
  ['blank name', { name: '' }],
  ['blank username', { username: '' }],
  ['username that is not an email', { username: 'not-an-email' }],
  ['username of another client', { username: 'dwisoky@yahoo.com' }],
] as [string, Json][];
