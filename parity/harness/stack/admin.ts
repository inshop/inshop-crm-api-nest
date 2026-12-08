import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ParitySettings } from '../settings.ts';
import { targetBaseUrl } from '../target.ts';
import { parseDotenv } from './dotenv.ts';
import { run, start } from './processes.ts';

const NUXT_BIN = 'node_modules/nuxt/bin/nuxt.js';
const STAMP_FILE = 'parity-build-stamp.json';
const BUILD_VALUES = /^NUXT_ENV_/;

/** The legacy admin copy the stack builds and serves, so /opt/legacy is never written. */
function legacyAdminCopy(settings: ParitySettings): string {
  return join(settings.runDir, 'legacy-admin');
}

/** Copies the read-only legacy admin, with its installed node_modules, under the run dir. */
export function prepareLegacyAdmin(settings: ParitySettings): string {
  const adminDir = legacyAdminCopy(settings);
  if (!existsSync(join(adminDir, 'package.json'))) {
    const skipped = ['.git', '.nuxt'].map((name) =>
      join(settings.legacyAdminDir, name),
    );
    cpSync(settings.legacyAdminDir, adminDir, {
      recursive: true,
      verbatimSymlinks: true,
      filter: (source) => !skipped.includes(source),
    });
  }
  return adminDir;
}

/** The admin's .env.dist values, its API proxy pointed at the target API, on the legacy Node. */
export function buildAdminEnv(settings: ParitySettings): NodeJS.ProcessEnv {
  const dotenv = parseDotenv(
    readFileSync(join(settings.legacyAdminDir, '.env.dist'), 'utf8'),
  );
  return {
    ...dotenv,
    NUXT_ENV_API_PROXY_URL: targetBaseUrl(settings),
    PATH: `${settings.legacyNodeBin}:${process.env.PATH ?? ''}`,
  };
}

// Nuxt inlines the NUXT_ENV_* values at build time, so a build is only reused for the same values.
function buildStamp(env: NodeJS.ProcessEnv): string {
  const values = Object.entries(env)
    .filter(([name]) => BUILD_VALUES.test(name))
    .sort(([left], [right]) => left.localeCompare(right));
  return JSON.stringify(values);
}

function isBuilt(adminDir: string, stamp: string): boolean {
  const stampPath = join(adminDir, STAMP_FILE);
  return (
    existsSync(join(adminDir, '.nuxt')) &&
    existsSync(stampPath) &&
    readFileSync(stampPath, 'utf8') === stamp
  );
}

/** Builds the legacy admin when its copy has no build for these values, then serves it. */
export async function startLegacyAdmin(
  settings: ParitySettings,
): Promise<void> {
  const cwd = prepareLegacyAdmin(settings);
  const env = buildAdminEnv(settings);
  const node = join(settings.legacyNodeBin, 'node');
  const stamp = buildStamp(env);
  if (!isBuilt(cwd, stamp)) {
    await run(node, [NUXT_BIN, 'build'], settings, { cwd, env });
    writeFileSync(join(cwd, STAMP_FILE), stamp);
  }
  await start(
    'admin',
    node,
    [
      NUXT_BIN,
      'start',
      '--hostname',
      '127.0.0.1',
      '--port',
      String(settings.adminPort),
    ],
    settings,
    { cwd, env, port: settings.adminPort },
  );
}
