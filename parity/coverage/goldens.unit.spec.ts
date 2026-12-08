import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { goldenRows } from './goldens.ts';

describe('goldenRows', () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'golden-rows-'));
    mkdirSync(join(dir, 'api', 'sub'), { recursive: true });
    writeFileSync(
      join(dir, 'api', 'two.json'),
      JSON.stringify({ meta: { rows: ['api:GET /a', 'api:POST /a'] } }),
    );
    writeFileSync(
      join(dir, 'api', 'sub', 'nested.json'),
      JSON.stringify({ meta: { rows: ['api:GET /a'] } }),
    );
    writeFileSync(join(dir, 'api', 'bare.json'), JSON.stringify({ meta: {} }));
    writeFileSync(join(dir, 'api', 'notes.txt'), 'not a golden');
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('maps each row id to the goldens that record it, walking subfolders', () => {
    const rows = goldenRows(dir);
    expect([...rows.keys()].sort()).toEqual(['api:GET /a', 'api:POST /a']);
    expect(rows.get('api:GET /a')).toEqual(
      expect.arrayContaining([
        join(dir, 'api', 'two.json'),
        join(dir, 'api', 'sub', 'nested.json'),
      ]),
    );
    expect(rows.get('api:POST /a')).toEqual([join(dir, 'api', 'two.json')]);
  });
});
