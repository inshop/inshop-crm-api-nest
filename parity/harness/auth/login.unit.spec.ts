import { createServer } from 'node:http';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { groups, roles } from './principals.ts';
import { loginAsGroup, loginAsRole, loginAsUser } from './login.ts';

let server: Server;
let counter = 0;
let accept = false;
let refusal: unknown;
const saved = { ...process.env };

beforeAll(async () => {
  server = createServer((req, res) => {
    let raw = '';
    req.on('data', (chunk: Buffer) => (raw += chunk.toString()));
    req.on('end', () => {
      const body = JSON.parse(raw) as { username: string; password: string };
      const ok =
        accept &&
        req.method === 'POST' &&
        req.url === '/login' &&
        body.username === 'demo' &&
        body.password === 'demo';
      counter += 1;
      res.writeHead(ok ? 200 : 401, { 'content-type': 'application/json' });
      res.end(
        JSON.stringify(
          ok
            ? {
                token: `token-${String(counter)}`,
                refresh_token: `refresh-${String(counter)}`,
              }
            : { code: 401, message: 'Invalid credentials.' },
        ),
      );
    });
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  process.env.PARITY_TARGET = 'new';
  process.env.PARITY_NEW_URL = `http://127.0.0.1:${String((server.address() as AddressInfo).port)}`;
  refusal = await loginAsUser('demo').catch((error: unknown) => error);
  accept = true;
});

afterAll(async () => {
  process.env = saved;
  await new Promise((resolve) => server.close(resolve));
});

describe('login helpers', () => {
  it('rejects with the status when the server refuses the credentials', () => {
    expect(refusal).toMatchObject({ status: 401 });
  });

  it('returns the token and refresh token for the posted credentials', async () => {
    const login = await loginAsUser('demo');
    expect(login.token).toMatch(/^token-\d+$/);
    expect(login.refreshToken).toMatch(/^refresh-\d+$/);
  });

  it('returns the first token on a second call in the same file', async () => {
    const first = await loginAsUser('demo');
    const second = await loginAsUser('demo');
    expect(second).toEqual(first);
  });

  it('rejects an unknown user', async () => {
    await expect(loginAsUser('nobody')).rejects.toThrow('unknown fixture user');
  });

  it('logs in every fixture group and role through the user that holds it', async () => {
    const demo = await loginAsUser('demo');
    for (const group of groups) {
      expect(await loginAsGroup(group.name)).toEqual(demo);
    }
    for (const role of roles) {
      expect(await loginAsRole(role.role)).toEqual(demo);
    }
  });
});
