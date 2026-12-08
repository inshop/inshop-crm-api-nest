import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { closeDatabase, query } from './database.ts';

const CLUSTER_TIMEOUT_MS = 120_000;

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

describe('database', () => {
  const dir = mkdtempSync(join(tmpdir(), 'parity-db-'));
  const saved = { ...process.env };
  let started = false;

  beforeAll(async () => {
    const port = await freePort();
    execFileSync('initdb', ['-D', dir, '-U', 'postgres', '--auth=trust'], {
      stdio: 'pipe',
    });
    execFileSync(
      'pg_ctl',
      [
        '-D',
        dir,
        '-o',
        `-p ${String(port)} -k ${dir} -c listen_addresses=127.0.0.1`,
        '-l',
        join(dir, 'pg.log'),
        '-w',
        'start',
      ],
      { stdio: 'pipe' },
    );
    started = true;
    process.env.PARITY_TARGET = 'new';
    process.env.PARITY_DB_PORT = String(port);
    process.env.PARITY_NEW_DATABASE = 'postgres';
  }, CLUSTER_TIMEOUT_MS);

  afterAll(async () => {
    await closeDatabase();
    process.env = saved;
    if (started) {
      execFileSync('pg_ctl', ['-D', dir, '-m', 'immediate', '-w', 'stop'], {
        stdio: 'pipe',
      });
    }
    rmSync(dir, { recursive: true, force: true });
  }, CLUSTER_TIMEOUT_MS);

  it('returns the selected rows', async () => {
    const rows = await query('SELECT $1::int AS n', [7]);
    expect(rows).toEqual([{ n: 7 }]);
  });

  it('reconnects after closeDatabase', async () => {
    await closeDatabase();
    const rows = await query('SELECT 1 AS one');
    expect(rows).toEqual([{ one: 1 }]);
  });
});
