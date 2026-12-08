import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import type { ParitySettings } from '../settings.ts';
import { start } from './processes.ts';

const FIXTURE_JWT_DIR = 'parity/fixtures/jwt';
const DOTENV_LINE = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/;

function unquote(raw: string): string {
  const value = raw.trim();
  const quote = value[0];
  if ((quote === '"' || quote === "'") && value.endsWith(quote)) {
    return value.slice(1, -1);
  }
  return value.replace(/\s+#.*$/, '');
}

function parseDotenv(text: string): Record<string, string> {
  const values: Record<string, string> = {};
  for (const line of text.split('\n')) {
    const match = DOTENV_LINE.exec(line);
    if (match?.[1] !== undefined && !line.trimStart().startsWith('#')) {
      values[match[1]] = unquote(match[2] ?? '');
    }
  }
  return values;
}

/** The legacy app copy the stack runs: the legacy hard-codes its JWT keys under its own project dir. */
function legacyAppDir(settings: ParitySettings): string {
  return join(settings.runDir, 'legacy-app');
}

/** Copies the read-only legacy app under the run dir and puts the test JWT keys in its config/jwt. */
export function prepareLegacyApp(settings: ParitySettings): string {
  const appDir = legacyAppDir(settings);
  if (!existsSync(join(appDir, 'composer.json'))) {
    const skipped = ['.git', 'var'].map((name) =>
      join(settings.legacyDir, name),
    );
    cpSync(settings.legacyDir, appDir, {
      recursive: true,
      verbatimSymlinks: true,
      filter: (source) => !skipped.includes(source),
    });
  }
  // twig.yaml reads templates/, but the legacy keeps its mail views in src/Resources/views;
  // the copy links them so the mail can render (the legacy dir is not touched).
  const templates = join(appDir, 'templates');
  if (!existsSync(templates)) {
    symlinkSync(join(appDir, 'src', 'Resources', 'views'), templates);
  }
  const jwtDir = join(appDir, 'config', 'jwt');
  mkdirSync(jwtDir, { recursive: true });
  for (const key of ['private.pem', 'public.pem']) {
    cpSync(resolve(FIXTURE_JWT_DIR, key), join(jwtDir, key));
  }
  return appDir;
}

/** The legacy .env values plus the parity test settings. */
export function buildLegacyEnv(settings: ParitySettings): NodeJS.ProcessEnv {
  const dotenv = parseDotenv(
    readFileSync(join(settings.legacyDir, '.env'), 'utf8'),
  );
  const database = settings.legacyDatabase;
  const port = String(settings.databasePort);
  return {
    ...dotenv,
    DATABASE_URL: `postgresql://postgres@127.0.0.1:${port}/${database}?serverVersion=16&charset=utf8`,
    DATABASE_DRIVER: 'pdo_pgsql',
    DATABASE_HOST: '127.0.0.1',
    DATABASE_PORT: port,
    DATABASE_NAME: database,
    DATABASE_USER: 'postgres',
    DATABASE_PASSWORD: '',
    JWT_SECRET_KEY: resolve(FIXTURE_JWT_DIR, 'private.pem'),
    JWT_PUBLIC_KEY: resolve(FIXTURE_JWT_DIR, 'public.pem'),
    JWT_PASSPHRASE: '',
    MAILER_DSN: `smtp://127.0.0.1:${String(settings.mailPort)}`,
    APP_CACHE_DIR: join(settings.runDir, 'legacy-cache'),
    APP_LOG_DIR: join(settings.runDir, 'legacy-log'),
  };
}

function phpSocket(settings: ParitySettings): string {
  return join(settings.runDir, 'php-fpm.sock');
}

export function writePhpFpmConfig(settings: ParitySettings): string {
  const path = join(settings.runDir, 'php-fpm.conf');
  writeFileSync(
    path,
    `[global]
pid = ${join(settings.runDir, 'php-fpm.master.pid')}
error_log = ${join(settings.runDir, 'php-fpm.error.log')}
daemonize = no

[www]
listen = ${phpSocket(settings)}
pm = static
pm.max_children = 2
clear_env = no
catch_workers_output = yes
`,
  );
  return path;
}

export function writeNginxConfig(settings: ParitySettings): string {
  const path = join(settings.runDir, 'nginx.conf');
  const temp = (name: string): string => join(settings.runDir, `nginx-${name}`);
  writeFileSync(
    path,
    `daemon off;
pid ${join(settings.runDir, 'nginx.master.pid')};
error_log ${join(settings.runDir, 'nginx.error.log')};
events {}
http {
  access_log ${join(settings.runDir, 'nginx.access.log')};
  client_body_temp_path ${temp('body')};
  proxy_temp_path ${temp('proxy')};
  fastcgi_temp_path ${temp('fastcgi')};
  uwsgi_temp_path ${temp('uwsgi')};
  scgi_temp_path ${temp('scgi')};
  server {
    listen 127.0.0.1:${String(settings.legacyPort)};
    root ${join(legacyAppDir(settings), 'public')};
    location / {
      try_files $uri /index.php$is_args$args;
    }
    location ~ ^/index\\.php(/|$) {
      fastcgi_pass unix:${phpSocket(settings)};
      fastcgi_split_path_info ^(.+\\.php)(/.*)$;
      include /etc/nginx/fastcgi_params;
      fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
      fastcgi_param DOCUMENT_ROOT $realpath_root;
      internal;
    }
    location ~ \\.php$ {
      return 404;
    }
  }
}
`,
  );
  return path;
}

/** Starts php-fpm8.1 and nginx for the legacy app, both on the fixed clock. */
export async function startLegacy(settings: ParitySettings): Promise<void> {
  prepareLegacyApp(settings);
  // The dev profiler calls uniqid() more than once, which never returns on a frozen clock.
  const env: NodeJS.ProcessEnv = {
    ...buildLegacyEnv(settings),
    APP_ENV: 'prod',
    APP_DEBUG: '0',
  };
  mkdirSync(env.APP_CACHE_DIR ?? '', { recursive: true });
  mkdirSync(env.APP_LOG_DIR ?? '', { recursive: true });
  const asRoot = process.getuid?.() === 0 ? ['-R'] : [];
  await start(
    'php-fpm',
    'php-fpm8.1',
    ['-F', '-y', writePhpFpmConfig(settings), ...asRoot],
    settings,
    { env },
  );
  await start(
    'nginx',
    'nginx',
    ['-c', writeNginxConfig(settings), '-p', settings.runDir],
    settings,
    { port: settings.legacyPort },
  );
}
