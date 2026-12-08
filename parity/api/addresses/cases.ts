import type { Json } from '../../harness/normalise/core.ts';

export const POST = '[P:api:POST /addresses.{_format}]';
export const PUT = '[P:api:PUT /addresses/{id}.{_format}]';

export const valid = (city: string): Json => ({
  client: '/clients/5',
  country: '/countries/3',
  city,
  region: 'Region',
  district: 'District',
  postCode: '00-001',
  street: 'Street',
  building: '1',
  apartment: '2',
  comment: 'Comment',
});

/** Validation errors of an update: title and body. */
export const UPDATE_INVALID = [
  ['blank city', { ...(valid('x') as object), city: '' }],
  [
    'missing country',
    { client: '/clients/5', city: 'No country', street: 'S', building: '1' },
  ],
  ['blank street', { ...(valid('x') as object), street: '' }],
  ['blank building', { ...(valid('x') as object), building: '' }],
  ['missing client', { country: '/countries/3', city: 'No client' }],
  ['unknown client', { client: '/clients/999999', country: '/countries/3' }],
  ['unknown country', { client: '/clients/5', country: '/countries/999999' }],
  ['null client', { client: null, country: '/countries/3' }],
  ['city of the wrong type', { ...(valid('x') as object), city: 12 }],
  ['too long city', { ...(valid('x') as object), city: 'x'.repeat(256) }],
] as [string, Json][];

/** Validation errors of a create: the empty body, then the update errors. */
export const CREATE_INVALID = [['empty body', {}], ...UPDATE_INVALID] as [
  string,
  Json,
][];
