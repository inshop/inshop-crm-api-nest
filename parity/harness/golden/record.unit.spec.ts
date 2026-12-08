import { mkdtemp, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readParitySettings } from '../settings.ts';
import { checkGolden } from './check.ts';

const title = 'logs in [P:api:POST /login] [P:api:POST /token/refresh]';
const record = { response: { status: 200, headers: {}, body: { ok: true } } };

async function settingsIn(env: Record<string, string>) {
  const goldenDir = await mkdtemp(join(tmpdir(), 'golden-'));
  return {
    goldenDir,
    settings: readParitySettings({ PARITY_GOLDEN_DIR: goldenDir, ...env }),
  };
}

describe('record mode', () => {
  it('writes the golden with the row ids of the title', async () => {
    const { goldenDir, settings } = await settingsIn({
      PARITY_MODE: 'record',
    });
    const { actual, expected } = await checkGolden(
      'auth',
      title,
      record,
      settings,
    );
    const text = await readFile(
      join(goldenDir, 'api', 'auth', 'logs-in.json'),
      'utf8',
    );
    expect(text).toBe(actual);
    expect(expected).toBe(actual);
    expect((JSON.parse(text) as { meta: unknown }).meta).toEqual({
      test: title,
      rows: ['api:POST /login', 'api:POST /token/refresh'],
    });
  });

  it('refuses target new and writes nothing', async () => {
    const { goldenDir, settings } = await settingsIn({
      PARITY_MODE: 'record',
      PARITY_TARGET: 'new',
    });
    await expect(checkGolden('auth', title, record, settings)).rejects.toThrow(
      /legacy/,
    );
    expect(await readdir(goldenDir)).toEqual([]);
  });
});
