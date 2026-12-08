interface DatabaseSettings {
  host: string;
  port: number;
  username: string;
  password: string;
  name: string;
}

export interface Settings {
  port: number;
  database: DatabaseSettings;
}

export const SETTINGS = Symbol('SETTINGS');

const DEFAULT_PORT = 3000;
const DEFAULT_DATABASE_PORT = 5432;
const MAX_PORT = 65535;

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

function readText(
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: string,
): string {
  const raw = env[name];
  return raw === undefined || raw === '' ? fallback : raw;
}

export function readSettings(env: NodeJS.ProcessEnv): Settings {
  return {
    port: readPort(env, 'PORT', DEFAULT_PORT),
    database: {
      host: readText(env, 'DATABASE_HOST', 'localhost'),
      port: readPort(env, 'DATABASE_PORT', DEFAULT_DATABASE_PORT),
      username: readText(env, 'DATABASE_USER', 'postgres'),
      password: readText(env, 'DATABASE_PASSWORD', ''),
      name: readText(env, 'DATABASE_NAME', 'inshop_crm'),
    },
  };
}
