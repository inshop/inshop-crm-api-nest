import { assertRecordAllowed } from './guard.ts';

describe('assertRecordAllowed', () => {
  it('refuses record mode for target new', () => {
    expect(() => {
      assertRecordAllowed({ mode: 'record', target: 'new' });
    }).toThrow(/legacy/);
  });

  it('allows record mode for target legacy', () => {
    expect(() => {
      assertRecordAllowed({ mode: 'record', target: 'legacy' });
    }).not.toThrow();
  });

  it.each(['legacy', 'new'] as const)('allows compare for %s', (target) => {
    expect(() => {
      assertRecordAllowed({ mode: 'compare', target });
    }).not.toThrow();
  });
});
