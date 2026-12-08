import { outcome } from './outcome.ts';

const collection = (ids: string[], total = ids.length): unknown => ({
  'hydra:member': ids.map((id) => ({ '@id': id })),
  'hydra:totalItems': total,
});

describe('outcome', () => {
  it('marks 403 as denied and keeps no rows', () => {
    expect(outcome(403, collection(['/a/1']), 3)).toEqual({
      status: 403,
      access: 'denied',
    });
  });

  it('marks an item as allowed without rows', () => {
    expect(outcome(200, { '@id': '/a/1' }, 3)).toEqual({
      status: 200,
      access: 'allowed',
    });
  });

  it('marks a non-403 error status as allowed', () => {
    expect(outcome(404, { 'hydra:description': 'Not Found' })).toEqual({
      status: 404,
      access: 'allowed',
    });
  });

  it('marks a collection that holds the reference total as allowed, with sorted rows', () => {
    expect(outcome(200, collection(['/a/2', '/a/1']), 2)).toEqual({
      status: 200,
      access: 'allowed',
      total: 2,
      rows: ['/a/1', '/a/2'],
    });
  });

  it('marks a collection below the reference total as filtered', () => {
    expect(outcome(200, collection(['/a/1']), 2)).toEqual({
      status: 200,
      access: 'filtered',
      total: 1,
      rows: ['/a/1'],
    });
  });
});
