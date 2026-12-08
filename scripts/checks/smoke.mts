import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import request from 'supertest';

const POLL_INTERVAL_MS = 250;
const POLL_LIMIT_MS = 30_000;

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

function startDatabase(dir: string, port: number): void {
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
}

async function waitForAnswer(
  baseUrl: string,
  hasExited: () => boolean,
): Promise<void> {
  const deadline = Date.now() + POLL_LIMIT_MS;
  while (Date.now() < deadline) {
    if (hasExited()) {
      throw new Error('the app exited before it answered');
    }
    try {
      const response = await request(baseUrl).get('/');
      if (
        response.status === 404 &&
        (response.body as { statusCode?: number }).statusCode === 404
      ) {
        return;
      }
      throw new Error(`unexpected answer: ${String(response.status)}`);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.startsWith('unexpected answer')
      ) {
        throw error;
      }
      await sleep(POLL_INTERVAL_MS);
    }
  }
  throw new Error(`the app did not answer within ${String(POLL_LIMIT_MS)} ms`);
}

function buildApp(): void {
  execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });
}

async function main(): Promise<void> {
  buildApp();
  const dir = mkdtempSync(join(tmpdir(), 'smoke-'));
  const [appPort, databasePort] = [await freePort(), await freePort()];
  let output = '';
  let exited = false;
  const app = spawn('node', ['dist/main.js'], {
    env: {
      ...process.env,
      PORT: String(appPort),
      DATABASE_HOST: '127.0.0.1',
      DATABASE_PORT: String(databasePort),
      DATABASE_USER: 'postgres',
      DATABASE_NAME: 'postgres',
    },
  });
  app.stdout.on('data', (chunk: Buffer) => (output += chunk.toString()));
  app.stderr.on('data', (chunk: Buffer) => (output += chunk.toString()));
  app.on('exit', () => (exited = true));

  try {
    startDatabase(dir, databasePort);
    await waitForAnswer(`http://127.0.0.1:${String(appPort)}`, () => exited);
    console.log(`smoke ok: the app answers on port ${String(appPort)}`);
  } catch (error) {
    console.error(output);
    throw error;
  } finally {
    app.kill();
    try {
      execFileSync('pg_ctl', ['-D', dir, 'stop', '-m', 'fast'], {
        stdio: 'pipe',
      });
    } catch {
      // the database never started
    }
    rmSync(dir, { recursive: true, force: true });
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
