import type { ParitySettings } from '../settings.ts';

/** Golden files come from the legacy system only. */
export function assertRecordAllowed(
  settings: Pick<ParitySettings, 'mode' | 'target'>,
): void {
  if (settings.mode === 'record' && settings.target !== 'legacy') {
    throw new Error(
      `Record mode needs PARITY_TARGET=legacy, got "${settings.target}"`,
    );
  }
}
