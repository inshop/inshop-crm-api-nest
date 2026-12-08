import type { Json } from '../../harness/normalise/core.ts';

export const POST = '[P:api:POST /contact_types.{_format}]';
export const PUT = '[P:api:PUT /contact_types/{id}.{_format}]';

/** Validation errors of a create: title and body. */
export const CREATE_INVALID = [
  ['blank name', { name: '' }],
  ['missing name', {}],
  ['name of the wrong type', { name: 12 }],
  ['null name', { name: null }],
] as [string, Json][];

/** Validation errors of an update: title and body. */
export const UPDATE_INVALID = [
  ['blank name', { name: '' }],
  ['name of the wrong type', { name: 12 }],
] as [string, Json][];
