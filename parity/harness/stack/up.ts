import { pathToFileURL } from 'node:url';
import { readParitySettings, type ParitySettings } from '../settings.ts';
import { startLegacyAdmin } from './admin.ts';
import { startLegacy } from './legacy.ts';
import { loadSnapshot, restoreSnapshot, startPostgres } from './postgres.ts';
import { start } from './processes.ts';

export interface UpOptions {
  /** Also serve the legacy admin, when the admin target is legacy. */
  admin?: boolean;
}

/** Starts PostgreSQL with the snapshot, the stubs and, for the legacy target, the legacy API and, on request, the admin. */
export async function up(
  settings: ParitySettings,
  options: UpOptions = {},
): Promise<void> {
  await startPostgres(settings);
  await loadSnapshot(settings);
  await restoreSnapshot(settings);
  await start('mail', 'node', ['parity/stubs/mail/main.ts'], settings, {
    port: settings.mailPort,
  });
  if (settings.target === 'legacy') {
    await startLegacy(settings);
  }
  if (options.admin === true && settings.adminTarget === 'legacy') {
    await startLegacyAdmin(settings);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await up(readParitySettings(), { admin: true });
}
