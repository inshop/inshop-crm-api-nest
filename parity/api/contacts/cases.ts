import type { Json } from '../../harness/normalise/core.ts';

export const POST = '[P:api:POST /contacts.{_format}]';
export const PUT = '[P:api:PUT /contacts/{id}.{_format}]';

export const VALID = {
  value: 'valid@example.com',
  contactType: '/contact_types/2',
  client: '/clients/1',
};

/** Validation errors, the same for a create and an update: title and body. */
export const INVALID = [
  ['blank value', { ...VALID, value: '' }],
  ['missing value', { contactType: VALID.contactType, client: VALID.client }],
  ['null value', { ...VALID, value: null }],
  ['value of the wrong type', { ...VALID, value: 12 }],
  ['value that is too long', { ...VALID, value: 'x'.repeat(256) }],
  ['missing contact type', { value: VALID.value, client: VALID.client }],
  ['null contact type', { ...VALID, contactType: null }],
  ['unknown contact type', { ...VALID, contactType: '/contact_types/999999' }],
  ['contact type of the wrong type', { ...VALID, contactType: 12 }],
  ['missing client', { value: VALID.value, contactType: VALID.contactType }],
  ['null client', { ...VALID, client: null }],
  ['unknown client', { ...VALID, client: '/clients/999999' }],
  ['client of the wrong type', { ...VALID, client: 12 }],
] as [string, Json][];
