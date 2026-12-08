import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readParitySettings } from '../settings.ts';
import { buildAdminEnv, prepareLegacyAdmin } from './admin.ts';

describe('legacy admin stack', () => {
  const dir = mkdtempSync(join(tmpdir(), 'parity-admin-'));
  const adminDir = join(dir, 'admin');
  const runDir = join(dir, 'run');
  const settings = readParitySettings({
    PARITY_LEGACY_ADMIN_DIR: adminDir,
    PARITY_LEGACY_NODE_BIN: '/legacy/node/bin',
    PARITY_RUN_DIR: runDir,
    PARITY_LEGACY_PORT: '18088',
  });

  beforeAll(() => {
    mkdirSync(join(adminDir, 'pages'), { recursive: true });
    mkdirSync(join(adminDir, '.nuxt'));
    writeFileSync(join(adminDir, 'package.json'), '{}');
    writeFileSync(join(adminDir, 'pages', 'index.vue'), '<template />');
    writeFileSync(
      join(adminDir, '.env.dist'),
      [
        'NUXT_ENV_API_URL=/api/proxy',
        'NUXT_ENV_API_PROXY_URL=http://localhost:8888',
        "NUXT_ENV_APP_GA=''",
      ].join('\n'),
    );
  });

  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('copies the admin under the run dir and leaves the source alone', () => {
    const copy = prepareLegacyAdmin(settings);
    expect(copy).toBe(join(runDir, 'legacy-admin'));
    expect(existsSync(join(copy, 'pages', 'index.vue'))).toBe(true);
    expect(existsSync(join(copy, '.nuxt'))).toBe(false);
    expect(existsSync(join(adminDir, '.nuxt'))).toBe(true);
  });

  it('keeps the .env.dist values and points the proxy at the legacy API', () => {
    const env = buildAdminEnv(settings);
    expect(env.NUXT_ENV_API_URL).toBe('/api/proxy');
    expect(env.NUXT_ENV_APP_GA).toBe('');
    expect(env.NUXT_ENV_API_PROXY_URL).toBe('http://127.0.0.1:18088');
  });

  it('puts the legacy Node first on the path', () => {
    expect(buildAdminEnv(settings).PATH?.startsWith('/legacy/node/bin:')).toBe(
      true,
    );
  });
});
