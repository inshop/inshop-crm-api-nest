import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readParitySettings } from '../harness/settings.ts';
import { buildLegacyEnv, prepareLegacyApp } from '../harness/stack/legacy.ts';
import { run } from '../harness/stack/processes.ts';
import { ROUTES_PATH } from './routes.ts';

/** Writes the legacy router table (`bin/console debug:router`) to legacy-routes.txt. */
async function dumpRoutes(): Promise<void> {
  const runDir = mkdtempSync(join(tmpdir(), 'parity-routes-'));
  const settings = { ...readParitySettings(), runDir };
  try {
    const cwd = prepareLegacyApp(settings);
    // The prod kernel, as startLegacy runs it: the dev profiler hangs on the frozen clock.
    const env = {
      ...buildLegacyEnv(settings),
      APP_ENV: 'prod',
      APP_DEBUG: '0',
    };
    const table = await run('php', ['bin/console', 'debug:router'], settings, {
      cwd,
      env,
    });
    writeFileSync(ROUTES_PATH, table);
  } finally {
    rmSync(runDir, { recursive: true, force: true });
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await dumpRoutes();
}
