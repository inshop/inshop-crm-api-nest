import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ParitySettings } from '../settings.ts';
import { targetDatabase } from '../target.ts';
import { run, start, stop } from './processes.ts';

const SNAPSHOT_DATABASE = 'parity_snapshot';
const MAINTENANCE_DATABASE = 'postgres';

function quoted(identifier: string): string {
  return `"${identifier.replaceAll('"', '""')}"`;
}

function psql(
  settings: ParitySettings,
  database: string,
  args: string[],
): Promise<string> {
  return run(
    'psql',
    [
      '-h',
      '127.0.0.1',
      '-p',
      String(settings.databasePort),
      '-U',
      'postgres',
      '-d',
      database,
      '-v',
      'ON_ERROR_STOP=1',
      ...args,
    ],
    settings,
  );
}

export async function startPostgres(settings: ParitySettings): Promise<void> {
  const dataDir = join(settings.runDir, 'pgdata');
  if (!existsSync(join(dataDir, 'PG_VERSION'))) {
    await run(
      'initdb',
      ['-D', dataDir, '-U', 'postgres', '--auth=trust'],
      settings,
    );
  }
  await start(
    'postgres',
    'postgres',
    [
      '-D',
      dataDir,
      '-p',
      String(settings.databasePort),
      '-k',
      settings.runDir,
      '-c',
      'listen_addresses=127.0.0.1',
    ],
    settings,
    { port: settings.databasePort },
  );
}

/** Recreates the template database from a SQL dump. */
export async function loadSnapshot(
  settings: ParitySettings,
  sqlPath = 'parity/fixtures/legacy.sql',
): Promise<void> {
  const snapshot = quoted(SNAPSHOT_DATABASE);
  await psql(settings, MAINTENANCE_DATABASE, [
    '-c',
    `DROP DATABASE IF EXISTS ${snapshot} WITH (FORCE)`,
    '-c',
    `CREATE DATABASE ${snapshot}`,
  ]);
  await psql(settings, SNAPSHOT_DATABASE, ['-f', sqlPath]);
}

/** Replaces the target database with a copy of the snapshot. */
export async function restoreSnapshot(settings: ParitySettings): Promise<void> {
  const target = quoted(targetDatabase(settings));
  await psql(settings, MAINTENANCE_DATABASE, [
    '-c',
    `DROP DATABASE IF EXISTS ${target} WITH (FORCE)`,
    '-c',
    `CREATE DATABASE ${target} TEMPLATE ${quoted(SNAPSHOT_DATABASE)}`,
  ]);
}

export function stopPostgres(settings: ParitySettings): Promise<void> {
  return stop('postgres', settings);
}
