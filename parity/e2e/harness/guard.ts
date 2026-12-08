import { assertRecordAllowed } from '../../harness/golden/guard.ts';
import type { ParitySettings } from '../../harness/settings.ts';

/** Screen goldens come from the legacy API and the legacy admin only. */
export function assertScreenRecordAllowed(
  settings: Pick<ParitySettings, 'mode' | 'target' | 'adminTarget'>,
): void {
  assertRecordAllowed(settings);
  if (settings.mode === 'record' && settings.adminTarget !== 'legacy') {
    throw new Error(
      `Record mode needs PARITY_ADMIN_TARGET=legacy, got "${settings.adminTarget}"`,
    );
  }
}
