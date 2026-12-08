import type { ParitySettings } from '../../harness/settings.ts';
import { assertScreenRecordAllowed } from './guard.ts';

type Settings = Pick<ParitySettings, 'mode' | 'target' | 'adminTarget'>;

function allowed(settings: Settings): () => void {
  return () => {
    assertScreenRecordAllowed(settings);
  };
}

describe('assertScreenRecordAllowed', () => {
  it('refuses record mode against the new API', () => {
    expect(
      allowed({ mode: 'record', target: 'new', adminTarget: 'legacy' }),
    ).toThrow('PARITY_TARGET=legacy');
  });

  it('refuses record mode against the new admin', () => {
    expect(
      allowed({ mode: 'record', target: 'legacy', adminTarget: 'new' }),
    ).toThrow('PARITY_ADMIN_TARGET=legacy');
  });

  it('allows record mode when both targets are legacy', () => {
    expect(
      allowed({ mode: 'record', target: 'legacy', adminTarget: 'legacy' }),
    ).not.toThrow();
  });

  it.each([
    ['legacy', 'legacy'],
    ['legacy', 'new'],
    ['new', 'legacy'],
    ['new', 'new'],
  ] as const)(
    'allows compare mode for API %s and admin %s',
    (target, admin) => {
      expect(
        allowed({ mode: 'compare', target, adminTarget: admin }),
      ).not.toThrow();
    },
  );
});
