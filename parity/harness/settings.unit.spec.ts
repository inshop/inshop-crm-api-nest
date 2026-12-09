import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';
import { readParitySettings } from './settings.ts';

describe('readParitySettings', () => {
  const defaults = {
    target: 'legacy',
    mode: 'compare',
    clock: '2024-01-15 10:00:00',
    runDir: join(tmpdir(), 'inshop-parity'),
    legacyDir: '/opt/legacy/api',
    legacyPort: 8088,
    databasePort: 55432,
    mailPort: 2525,
    phpWorkers: availableParallelism(),
    legacyDatabase: 'inshop_crm_legacy',
    newUrl: 'http://127.0.0.1:3000',
    newDatabase: 'inshop_crm',
    goldenDir: 'parity/golden',
    adminTarget: 'legacy',
    legacyAdminDir: '/opt/legacy/admin',
    legacyNodeBin: '/opt/node-legacy/bin',
    adminPort: 8089,
    newAdminUrl: 'http://127.0.0.1:3001',
    screenshotTolerance: 0,
  };

  it('gives the defaults for an empty environment', () => {
    expect(readParitySettings({})).toEqual(defaults);
  });

  it('reads empty strings as defaults', () => {
    expect(
      readParitySettings({ PARITY_TARGET: '', PARITY_DB_PORT: '' }),
    ).toEqual(defaults);
  });

  it('reads a filled environment', () => {
    expect(
      readParitySettings({
        PARITY_TARGET: 'new',
        PARITY_MODE: 'record',
        PARITY_CLOCK: '2030-01-01 00:00:00',
        PARITY_RUN_DIR: '/run/x',
        PARITY_LEGACY_DIR: '/legacy',
        PARITY_LEGACY_PORT: '9000',
        PARITY_DB_PORT: '9001',
        PARITY_MAIL_PORT: '9002',
        PARITY_PHP_WORKERS: '6',
        PARITY_LEGACY_DATABASE: 'old',
        PARITY_NEW_URL: 'http://127.0.0.1:4000',
        PARITY_NEW_DATABASE: 'fresh',
        PARITY_GOLDEN_DIR: 'gold',
        PARITY_ADMIN_TARGET: 'new',
        PARITY_LEGACY_ADMIN_DIR: '/admin',
        PARITY_LEGACY_NODE_BIN: '/node/bin',
        PARITY_ADMIN_PORT: '9003',
        PARITY_NEW_ADMIN_URL: 'http://127.0.0.1:4001',
        PARITY_SCREENSHOT_TOLERANCE: '0.01',
      }),
    ).toEqual({
      target: 'new',
      mode: 'record',
      clock: '2030-01-01 00:00:00',
      runDir: '/run/x',
      legacyDir: '/legacy',
      legacyPort: 9000,
      databasePort: 9001,
      mailPort: 9002,
      phpWorkers: 6,
      legacyDatabase: 'old',
      newUrl: 'http://127.0.0.1:4000',
      newDatabase: 'fresh',
      goldenDir: 'gold',
      adminTarget: 'new',
      legacyAdminDir: '/admin',
      legacyNodeBin: '/node/bin',
      adminPort: 9003,
      newAdminUrl: 'http://127.0.0.1:4001',
      screenshotTolerance: 0.01,
    });
  });

  it('throws on an invalid PARITY_TARGET', () => {
    expect(() => readParitySettings({ PARITY_TARGET: 'old' })).toThrow(
      'PARITY_TARGET must be one of legacy, new',
    );
  });

  it('throws on an invalid PARITY_MODE', () => {
    expect(() => readParitySettings({ PARITY_MODE: 'write' })).toThrow(
      'PARITY_MODE must be one of compare, record',
    );
  });

  it('throws on an invalid PARITY_ADMIN_TARGET', () => {
    expect(() => readParitySettings({ PARITY_ADMIN_TARGET: 'old' })).toThrow(
      'PARITY_ADMIN_TARGET must be one of legacy, new',
    );
  });

  it('throws on an invalid PARITY_SCREENSHOT_TOLERANCE', () => {
    expect(() =>
      readParitySettings({ PARITY_SCREENSHOT_TOLERANCE: '2' }),
    ).toThrow('PARITY_SCREENSHOT_TOLERANCE must be a number from 0 to 1');
  });

  it('throws on an invalid PARITY_PHP_WORKERS', () => {
    for (const value of ['0', 'x']) {
      expect(() => readParitySettings({ PARITY_PHP_WORKERS: value })).toThrow(
        'PARITY_PHP_WORKERS must be an integer of at least 1',
      );
    }
  });

  it('throws on an invalid port', () => {
    expect(() => readParitySettings({ PARITY_MAIL_PORT: '70000' })).toThrow(
      'PARITY_MAIL_PORT must be an integer from 1 to 65535',
    );
  });
});
