import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import type { Server } from 'node:http';
import { createServer } from 'node:net';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { closeDatabase, query } from '../database.ts';
import type { Login } from './login.ts';
import { roles } from './principals.ts';
import { loginAsOnlyRole } from './single-role.ts';

const CLUSTER_TIMEOUT_MS = 120_000;
const ROLE = 'ROLE_CLIENT_LIST';

async function freePort(): Promise<number> {
  const server = createServer();
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const { port } = server.address() as AddressInfo;
  await new Promise((done) => server.close(done));
  return port;
}

describe('loginAsOnlyRole', () => {
  const dir = mkdtempSync(join(tmpdir(), 'parity-only-role-'));
  const saved = { ...process.env };
  let started = false;
  let server: Server;
  const logins: { username: string; password: string }[] = [];
  let first: Login;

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
    execFileSync(
      'psql',
      [
        '-h',
        '127.0.0.1',
        '-p',
        String(port),
        '-U',
        'postgres',
        '-d',
        'postgres',
        '-v',
        'ON_ERROR_STOP=1',
        '-q',
        '-f',
        'parity/fixtures/legacy.sql',
      ],
      { stdio: 'pipe' },
    );
    server = createHttpServer((req, res) => {
      let raw = '';
      req.on('data', (chunk: Buffer) => (raw += chunk.toString()));
      req.on('end', () => {
        logins.push(JSON.parse(raw) as { username: string; password: string });
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(
          JSON.stringify({
            token: `token-${String(logins.length)}`,
            refresh_token: `refresh-${String(logins.length)}`,
          }),
        );
      });
    });
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
    process.env.PARITY_TARGET = 'new';
    process.env.PARITY_NEW_URL = `http://127.0.0.1:${String((server.address() as AddressInfo).port)}`;
    process.env.PARITY_DB_PORT = String(port);
    process.env.PARITY_NEW_DATABASE = 'postgres';
    first = await loginAsOnlyRole(ROLE);
  }, CLUSTER_TIMEOUT_MS);

  afterAll(async () => {
    await closeDatabase();
    process.env = saved;
    await new Promise((done) => server.close(done));
    if (started) {
      execFileSync('pg_ctl', ['-D', dir, '-m', 'immediate', '-w', 'stop'], {
        stdio: 'pipe',
      });
    }
    rmSync(dir, { recursive: true, force: true });
  }, CLUSTER_TIMEOUT_MS);

  it('returns the token of the server for the posted user', () => {
    expect(first).toEqual({ token: 'token-1', refreshToken: 'refresh-1' });
    expect(logins.slice(0, 1)).toEqual([
      { username: `parity-only-${ROLE}`, password: 'demo' },
    ]);
  });

  it('makes a group that holds exactly that role', async () => {
    const held = await query(
      `SELECT role.role FROM "group"
       JOIN group_role ON group_role.group_id = "group".id
       JOIN role ON role.id = group_role.role_id
       WHERE "group".name = $1`,
      [ROLE],
    );
    expect(held).toEqual([{ role: ROLE }]);
  });

  it('makes an active user in only that group with a bcrypt hash', async () => {
    const rows = await query(
      `SELECT "user".is_active, "user".password, "group".name AS group_name
       FROM "user"
       JOIN user_group ON user_group.user_id = "user".id
       JOIN "group" ON "group".id = user_group.group_id
       WHERE "user".username = $1`,
      [`parity-only-${ROLE}`],
    );
    expect(rows).toEqual([
      {
        is_active: true,
        password: expect.stringMatching(/^\$2y\$/) as unknown,
        group_name: ROLE,
      },
    ]);
  });

  it('returns the same login on a second call and adds no user', async () => {
    const before = await query('SELECT count(*)::int AS n FROM "user"');
    const second = await loginAsOnlyRole(ROLE);
    expect(second).toEqual(first);
    expect(await query('SELECT count(*)::int AS n FROM "user"')).toEqual(
      before,
    );
  });

  it('gives each role its own user', async () => {
    const other = roles.find((role) => role.role !== ROLE)?.role ?? '';
    const login = await loginAsOnlyRole(other);
    expect(login.token).not.toBe(first.token);
  });

  it('rejects a role that is not a fixture role', async () => {
    await expect(loginAsOnlyRole('ROLE_NOPE')).rejects.toThrow(
      'unknown fixture role',
    );
  });
});
