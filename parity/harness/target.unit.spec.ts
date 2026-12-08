import { createServer } from 'node:http';
import type { Server } from 'node:http';
import { readParitySettings } from './settings.ts';
import {
  adminBaseUrl,
  request,
  targetBaseUrl,
  targetDatabase,
} from './target.ts';

describe('target access', () => {
  const env = {
    PARITY_LEGACY_PORT: '8123',
    PARITY_NEW_URL: 'http://127.0.0.1:4123',
    PARITY_LEGACY_DATABASE: 'old_db',
    PARITY_NEW_DATABASE: 'new_db',
  };

  it('legacy picks its own base URL and database', () => {
    const settings = readParitySettings({ ...env, PARITY_TARGET: 'legacy' });
    expect(targetBaseUrl(settings)).toBe('http://127.0.0.1:8123');
    expect(targetDatabase(settings)).toBe('old_db');
  });

  it('new picks its own base URL and database', () => {
    const settings = readParitySettings({ ...env, PARITY_TARGET: 'new' });
    expect(targetBaseUrl(settings)).toBe('http://127.0.0.1:4123');
    expect(targetDatabase(settings)).toBe('new_db');
  });

  it('legacy picks its own admin URL', () => {
    const settings = readParitySettings({
      PARITY_ADMIN_TARGET: 'legacy',
      PARITY_ADMIN_PORT: '8124',
    });
    expect(adminBaseUrl(settings)).toBe('http://127.0.0.1:8124');
  });

  it('new picks its own admin URL', () => {
    const settings = readParitySettings({
      PARITY_ADMIN_TARGET: 'new',
      PARITY_NEW_ADMIN_URL: 'http://127.0.0.1:4124',
    });
    expect(adminBaseUrl(settings)).toBe('http://127.0.0.1:4124');
  });

  describe('request', () => {
    let server: Server;
    const saved = { ...process.env };

    beforeAll(async () => {
      server = createServer((incoming, outgoing) => {
        outgoing.end(`hit ${incoming.url ?? ''}`);
      });
      await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
      const address = server.address();
      if (address === null || typeof address === 'string') {
        throw new Error('no port');
      }
      process.env.PARITY_TARGET = 'new';
      process.env.PARITY_NEW_URL = `http://127.0.0.1:${String(address.port)}`;
    });

    afterAll(async () => {
      process.env = saved;
      await new Promise((done) => server.close(done));
    });

    it('reaches the server of the selected target', async () => {
      const response = await request('/ping');
      expect(await response.text()).toBe('hit /ping');
    });
  });
});
