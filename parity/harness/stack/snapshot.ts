import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readParitySettings, type ParitySettings } from '../settings.ts';
import { buildLegacyEnv, prepareLegacyApp } from './legacy.ts';
import { startPostgres } from './postgres.ts';
import { run, stopAll } from './processes.ts';

const SNAPSHOT_PATH = 'parity/fixtures/legacy.sql';
const SEED_PATH = 'parity/fixtures/seed.php';

// The steps of the legacy setup.sh that build the database.
const CONSOLE_STEPS = [
  ['doctrine:database:create'],
  ['doctrine:schema:update', '--force'],
  ['doctrine:migration:migrate', '--no-interaction'],
  ['doctrine:fixtures:load', '--append', '-n'],
];

// pg_dump 16 draws a random token for these psql guard lines on every run.
export function withoutRestrictLines(dump: string): string {
  return dump.replace(/^\\(?:un)?restrict .*\n/gm, '');
}

async function build(settings: ParitySettings): Promise<void> {
  const cwd = prepareLegacyApp(settings);
  const env = buildLegacyEnv(settings);
  const seed = resolve(SEED_PATH);
  await startPostgres(settings);
  for (const step of CONSOLE_STEPS) {
    await run(
      'php',
      ['-d', `auto_prepend_file=${seed}`, 'bin/console', ...step],
      settings,
      { cwd, env },
    );
  }
  await run(
    'pg_dump',
    [
      '--no-owner',
      '-h',
      '127.0.0.1',
      '-p',
      String(settings.databasePort),
      '-U',
      'postgres',
      '-f',
      resolve(SNAPSHOT_PATH),
      settings.legacyDatabase,
    ],
    settings,
  );
  const dump = resolve(SNAPSHOT_PATH);
  writeFileSync(dump, withoutRestrictLines(readFileSync(dump, 'utf8')));
}

/** Rebuilds parity/fixtures/legacy.sql in a temporary cluster on the fixed clock. */
export async function snapshot(base: ParitySettings): Promise<void> {
  const runDir = mkdtempSync(join(tmpdir(), 'parity-snapshot-'));
  const settings = { ...base, runDir };
  try {
    await build(settings);
  } finally {
    await stopAll(settings);
    rmSync(runDir, { recursive: true, force: true });
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await snapshot(readParitySettings());
}
