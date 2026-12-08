import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SCRIPT = join(import.meta.dirname, 'smoke.mts');
// The script starts a real PostgreSQL, which takes longer than a unit test.
const SMOKE_TIMEOUT_MS = 120_000;

const BUILD_SCRIPT = `
const { mkdirSync, writeFileSync } = require('node:fs');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/main.js', \`
require('node:http')
  .createServer((request, response) => {
    response.writeHead(404, { 'content-type': 'application/json' });
    response.end('{"statusCode":404}');
  })
  .listen(Number(process.env.PORT), '127.0.0.1');
\`);
`;

function runSmoke(staleMain?: string): { status: number; text: string } {
  const root = mkdtempSync(join(tmpdir(), 'smoke-project-'));
  try {
    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({
        name: 'smoke-project',
        private: true,
        scripts: { build: 'node build.cjs' },
      }),
    );
    writeFileSync(join(root, 'build.cjs'), BUILD_SCRIPT);
    if (staleMain !== undefined) {
      mkdirSync(join(root, 'dist'));
      writeFileSync(join(root, 'dist/main.js'), staleMain);
    }
    const result = spawnSync(process.execPath, [SCRIPT], {
      cwd: root,
      encoding: 'utf8',
    });
    return {
      status: result.status ?? -1,
      text: result.stdout + result.stderr,
    };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

describe('smoke check', () => {
  it(
    'builds the app before it starts it, when there is no dist',
    () => {
      expect(runSmoke()).toEqual({
        status: 0,
        text: expect.stringContaining('smoke ok') as string,
      });
    },
    SMOKE_TIMEOUT_MS,
  );

  it(
    'starts the fresh build, not a stale dist',
    () => {
      expect(runSmoke('process.exit(1);\n')).toEqual({
        status: 0,
        text: expect.stringContaining('smoke ok') as string,
      });
    },
    SMOKE_TIMEOUT_MS,
  );
});
