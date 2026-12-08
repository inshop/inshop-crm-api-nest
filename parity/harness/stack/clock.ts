import { existsSync } from 'node:fs';
import type { ParitySettings } from '../settings.ts';

const LIBRARY_DIRS: Record<string, string> = {
  x64: 'x86_64-linux-gnu',
  arm64: 'aarch64-linux-gnu',
};

function libfaketimePath(): string {
  const dir = LIBRARY_DIRS[process.arch];
  if (dir === undefined) {
    throw new Error(
      `libfaketime is not known for architecture ${process.arch}`,
    );
  }
  const path = `/usr/lib/${dir}/faketime/libfaketime.so.1`;
  if (!existsSync(path)) {
    throw new Error(`libfaketime is missing at ${path}`);
  }
  return path;
}

/** The one environment every stack process runs with: wall time frozen at the parity clock. */
export function clockEnv(
  settings: ParitySettings,
  base: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  return {
    ...base,
    LD_PRELOAD: libfaketimePath(),
    FAKETIME: settings.clock,
    FAKETIME_DONT_FAKE_MONOTONIC: '1',
    TZ: 'UTC',
  };
}

/** The fixed clock as one UTC instant, for the processes and the browser alike. */
export function clockInstant(settings: ParitySettings): Date {
  return new Date(`${settings.clock.replace(' ', 'T')}Z`);
}
