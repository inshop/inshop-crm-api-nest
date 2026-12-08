import { readParitySettings } from '../../harness/settings.ts';
import { up } from '../../harness/stack/up.ts';
import { assertScreenRecordAllowed } from './guard.ts';

/** Playwright globalSetup: refuses a record run on another target, then starts the stack with the admin. */
export default async function setup(): Promise<void> {
  const settings = readParitySettings();
  assertScreenRecordAllowed(settings);
  await up(settings, { admin: true });
}
