import { pathToFileURL } from 'node:url';
import { readParitySettings, type ParitySettings } from '../settings.ts';
import { stopAll } from './processes.ts';

/** Stops every process of the stack by its pid file. */
export function down(settings: ParitySettings): Promise<void> {
  return stopAll(settings);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await down(readParitySettings());
}
