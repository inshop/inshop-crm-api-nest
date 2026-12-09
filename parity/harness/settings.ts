import { availableParallelism, tmpdir } from 'node:os';
import { join } from 'node:path';

const TARGETS = ['legacy', 'new'] as const;
const MODES = ['compare', 'record'] as const;
const MAX_PORT = 65535;

export interface ParitySettings {
  target: (typeof TARGETS)[number];
  mode: (typeof MODES)[number];
  clock: string;
  runDir: string;
  legacyDir: string;
  legacyPort: number;
  databasePort: number;
  mailPort: number;
  phpWorkers: number;
  legacyDatabase: string;
  newUrl: string;
  newDatabase: string;
  goldenDir: string;
  adminTarget: (typeof TARGETS)[number];
  legacyAdminDir: string;
  legacyNodeBin: string;
  adminPort: number;
  newAdminUrl: string;
  screenshotTolerance: number;
}

function readText(
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: string,
): string {
  const raw = env[name];
  return raw === undefined || raw === '' ? fallback : raw;
}

function readPort(
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: number,
): number {
  const raw = env[name];
  if (raw === undefined || raw === '') {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > MAX_PORT) {
    throw new Error(
      `${name} must be an integer from 1 to ${String(MAX_PORT)}, got "${raw}"`,
    );
  }
  return value;
}

function readCount(
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: number,
): number {
  const raw = env[name];
  if (raw === undefined || raw === '') {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`${name} must be an integer of at least 1, got "${raw}"`);
  }
  return value;
}

function readRatio(
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: number,
): number {
  const raw = env[name];
  if (raw === undefined || raw === '') {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${name} must be a number from 0 to 1, got "${raw}"`);
  }
  return value;
}

function readChoice<T extends string>(
  env: NodeJS.ProcessEnv,
  name: string,
  allowed: readonly T[],
  fallback: T,
): T {
  const raw = readText(env, name, fallback);
  const found = allowed.find((value) => value === raw);
  if (found === undefined) {
    throw new Error(
      `${name} must be one of ${allowed.join(', ')}, got "${raw}"`,
    );
  }
  return found;
}

export function readParitySettings(
  env: NodeJS.ProcessEnv = process.env,
): ParitySettings {
  return {
    target: readChoice(env, 'PARITY_TARGET', TARGETS, 'legacy'),
    mode: readChoice(env, 'PARITY_MODE', MODES, 'compare'),
    clock: readText(env, 'PARITY_CLOCK', '2024-01-15 10:00:00'),
    runDir: readText(env, 'PARITY_RUN_DIR', join(tmpdir(), 'inshop-parity')),
    legacyDir: readText(env, 'PARITY_LEGACY_DIR', '/opt/legacy/api'),
    legacyPort: readPort(env, 'PARITY_LEGACY_PORT', 8088),
    databasePort: readPort(env, 'PARITY_DB_PORT', 55432),
    mailPort: readPort(env, 'PARITY_MAIL_PORT', 2525),
    phpWorkers: readCount(env, 'PARITY_PHP_WORKERS', availableParallelism()),
    legacyDatabase: readText(
      env,
      'PARITY_LEGACY_DATABASE',
      'inshop_crm_legacy',
    ),
    newUrl: readText(env, 'PARITY_NEW_URL', 'http://127.0.0.1:3000'),
    newDatabase: readText(env, 'PARITY_NEW_DATABASE', 'inshop_crm'),
    goldenDir: readText(env, 'PARITY_GOLDEN_DIR', 'parity/golden'),
    adminTarget: readChoice(env, 'PARITY_ADMIN_TARGET', TARGETS, 'legacy'),
    legacyAdminDir: readText(
      env,
      'PARITY_LEGACY_ADMIN_DIR',
      '/opt/legacy/admin',
    ),
    legacyNodeBin: readText(
      env,
      'PARITY_LEGACY_NODE_BIN',
      '/opt/node-legacy/bin',
    ),
    adminPort: readPort(env, 'PARITY_ADMIN_PORT', 8089),
    newAdminUrl: readText(env, 'PARITY_NEW_ADMIN_URL', 'http://127.0.0.1:3001'),
    screenshotTolerance: readRatio(env, 'PARITY_SCREENSHOT_TOLERANCE', 0),
  };
}
