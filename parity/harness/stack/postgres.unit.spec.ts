import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { closeDatabase, query } from '../database.ts';
import { readParitySettings } from '../settings.ts';
import { stopAll } from './processes.ts';
import {
  loadSnapshot,
  restoreSnapshot,
  startPostgres,
  stopPostgres,
} from './postgres.ts';

const CLUSTER_TIMEOUT_MS = 180_000;

async function freePort(): Promise<number> {
  const server = createServer();
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const address = server.address();
  await new Promise((done) => server.close(done));
  if (address === null || typeof address === 'string') {
    throw new Error('could not pick a free port');
  }
  return address.port;
}

describe('postgres on the fixed clock', () => {
  const dir = mkdtempSync(join(tmpdir(), 'parity-stack-'));
  const saved = { ...process.env };

  afterAll(async () => {
    await closeDatabase();
    process.env = saved;
    await stopPostgres(
      readParitySettings({ PARITY_RUN_DIR: join(dir, 'run') }),
    );
    rmSync(dir, { recursive: true, force: true });
  }, CLUSTER_TIMEOUT_MS);

  it(
    'restores the snapshot, runs on the clock and stops',
    async () => {
      process.env.PARITY_TARGET = 'new';
      process.env.PARITY_RUN_DIR = join(dir, 'run');
      process.env.PARITY_DB_PORT = String(await freePort());
      process.env.PARITY_NEW_DATABASE = 'parity_test';
      const settings = readParitySettings();
      const sqlPath = join(dir, 'snapshot.sql');
      writeFileSync(
        sqlPath,
        "CREATE TABLE item (id int PRIMARY KEY, name text);\nINSERT INTO item VALUES (1, 'first');\n",
      );

      await startPostgres(settings);
      await loadSnapshot(settings, sqlPath);
      await restoreSnapshot(settings);

      const [clock] = await query('SELECT now() AS now');
      const now = (clock as { now: Date }).now;
      expect(now.getTime()).toBe(Date.parse('2024-01-15T10:00:00Z'));

      await query("UPDATE item SET name = 'changed' WHERE id = 1");
      await closeDatabase();
      await restoreSnapshot(settings);
      expect(await query('SELECT name FROM item WHERE id = 1')).toEqual([
        { name: 'first' },
      ]);
      await closeDatabase();

      const pid = Number(
        readFileSync(join(settings.runDir, 'postgres.pid'), 'utf8'),
      );
      await stopAll(settings);
      expect(() => process.kill(pid, 0)).toThrow();
    },
    CLUSTER_TIMEOUT_MS,
  );
});
