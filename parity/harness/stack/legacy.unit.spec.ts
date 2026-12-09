import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { readParitySettings } from '../settings.ts';
import {
  buildLegacyEnv,
  writeNginxConfig,
  writePhpFpmConfig,
} from './legacy.ts';

describe('legacy stack configuration', () => {
  const dir = mkdtempSync(join(tmpdir(), 'parity-legacy-'));
  const legacyDir = join(dir, 'legacy');
  const runDir = join(dir, 'run');
  const settings = readParitySettings({
    PARITY_LEGACY_DIR: legacyDir,
    PARITY_RUN_DIR: runDir,
    PARITY_LEGACY_PORT: '18088',
    PARITY_MAIL_PORT: '12525',
    PARITY_DB_PORT: '15432',
    PARITY_PHP_WORKERS: '3',
  });

  beforeAll(() => {
    mkdirSync(legacyDir, { recursive: true });
    mkdirSync(runDir, { recursive: true });
    writeFileSync(
      join(legacyDir, '.env'),
      [
        '# comment',
        'APP_ENV=dev',
        'CLIENT_URL="http://localhost:3000"',
        "APP_SECRET='s3cret'",
        'JWT_PASSPHRASE=!ChangeMe!',
        'DATABASE_URL=',
        'CORS=^https?://x$ # trailing',
      ].join('\n'),
    );
  });

  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('keeps the .env values and sets the test settings', () => {
    const env = buildLegacyEnv(settings);
    expect(env.APP_ENV).toBe('dev');
    expect(env.CLIENT_URL).toBe('http://localhost:3000');
    expect(env.APP_SECRET).toBe('s3cret');
    expect(env.CORS).toBe('^https?://x$');
    expect(env.DATABASE_URL).toContain('127.0.0.1:15432/inshop_crm_legacy');
    expect(env.JWT_SECRET_KEY).toBe(resolve('parity/fixtures/jwt/private.pem'));
    expect(env.JWT_PUBLIC_KEY).toBe(resolve('parity/fixtures/jwt/public.pem'));
    expect(env.JWT_PASSPHRASE).toBe('');
    expect(env.MAILER_DSN).toBe('smtp://127.0.0.1:12525');
    expect(env.APP_CACHE_DIR?.startsWith(runDir)).toBe(true);
    expect(env.APP_LOG_DIR?.startsWith(runDir)).toBe(true);
  });

  it('writes nginx and php-fpm configs on the parity port and run dir', () => {
    const nginx = readFileSync(writeNginxConfig(settings), 'utf8');
    const fpm = readFileSync(writePhpFpmConfig(settings), 'utf8');
    expect(nginx).toContain('listen 127.0.0.1:18088;');
    expect(nginx).toContain('daemon off;');
    expect(nginx).toContain(`pid ${runDir}/nginx.master.pid;`);
    expect(nginx).toContain(`error_log ${runDir}/nginx.error.log;`);
    expect(fpm).toContain('pm = static');
    expect(fpm).toContain('pm.max_children = 3');
    expect(fpm).toContain('clear_env = no');
    expect(fpm).toContain('daemonize = no');
    expect(fpm).toContain(`pid = ${runDir}/php-fpm.master.pid`);
    expect(fpm).toContain(`error_log = ${runDir}/php-fpm.error.log`);
  });
});
