import { pathToFileURL } from 'node:url';
import { readParitySettings, type ParitySettings } from '../settings.ts';
import { startLegacy } from './legacy.ts';
import { loadSnapshot, restoreSnapshot, startPostgres } from './postgres.ts';
import { start } from './processes.ts';

/** Starts PostgreSQL with the snapshot, the stubs and, for the legacy target, the legacy API. */
export async function up(settings: ParitySettings): Promise<void> {
  await startPostgres(settings);
  await loadSnapshot(settings);
  await restoreSnapshot(settings);
  await start('mail', 'node', ['parity/stubs/mail/main.ts'], settings, {
    port: settings.mailPort,
  });
  if (settings.target === 'legacy') {
    await startLegacy(settings);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await up(readParitySettings());
}
