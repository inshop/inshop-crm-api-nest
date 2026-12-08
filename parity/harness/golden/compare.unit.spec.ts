import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Json } from '../normalise/core.ts';
import { readParitySettings } from '../settings.ts';
import { capture } from './capture.ts';
import { checkGolden } from './check.ts';

const title = 'reads [P:api:GET /items]';

async function settingsFor() {
  const goldenDir = await mkdtemp(join(tmpdir(), 'golden-'));
  return (mode: string) =>
    readParitySettings({ PARITY_GOLDEN_DIR: goldenDir, PARITY_MODE: mode });
}

describe('capture', () => {
  it('keeps only the headers a client relies on', async () => {
    const response = new Response('{"a":1}', {
      status: 201,
      headers: {
        'content-type': 'application/json',
        location: '/items/1',
        date: 'Mon, 15 Jan 2024 10:00:00 GMT',
        'x-powered-by': 'PHP',
      },
    });
    expect(await capture(response)).toEqual({
      response: {
        status: 201,
        headers: { 'content-type': 'application/json', location: '/items/1' },
        body: { a: 1 },
      },
    });
  });
});

describe('compare mode', () => {
  it('equals the recorded record and differs after a change', async () => {
    const forMode = await settingsFor();
    const record: Json = {
      response: { status: 200, headers: {}, body: { name: 'x' } },
    };
    await checkGolden('items', title, record, forMode('record'));
    const same = await checkGolden('items', title, record, forMode('compare'));
    expect(same.actual).toBe(same.expected);
    const changed = await checkGolden(
      'items',
      title,
      { response: { status: 200, headers: {}, body: { name: 'y' } } },
      forMode('compare'),
    );
    expect(changed.actual).not.toBe(changed.expected);
  });

  it('throws with the path when the golden is missing', async () => {
    const forMode = await settingsFor();
    await expect(
      checkGolden('items', title, {}, forMode('compare')),
    ).rejects.toThrow(/items[\\/]reads\.json/);
  });
});
