import { assertRecordAllowed } from '../golden/guard.ts';
import { readParitySettings } from '../settings.ts';
import { up } from './up.ts';

/** Jest globalSetup: refuses a record run on another target, then starts the stack. */
export default async function setup(): Promise<void> {
  const settings = readParitySettings();
  assertRecordAllowed(settings);
  await up(settings);
}
