import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const SCRIPT = join(import.meta.dirname, 'structure.mts');

function runStructure(files: string[]): { status: number; text: string } {
  const root = mkdtempSync(join(tmpdir(), 'structure-'));
  try {
    for (const file of files) {
      const path = join(root, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, '');
    }
    const result = spawnSync(process.execPath, [SCRIPT], {
      cwd: root,
      encoding: 'utf8',
    });
    return {
      status: result.status ?? -1,
      text: result.status === 0 ? result.stdout : result.stderr,
    };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function product(folder: string, count: number): string[] {
  return Array.from({ length: count }, (_, index) =>
    join(folder, `file${String(index)}.ts`),
  );
}

describe('structure check', () => {
  it('passes a grouping-only folder, also under src', () => {
    const result = runStructure([
      ...product('src/group/one', 3),
      ...product('src/group/two', 3),
    ]);
    expect(result).toEqual({ status: 0, text: 'structure ok\n' });
  });

  it.each(['parity/api', 'parity/e2e', 'parity/scenarios', 'parity/golden'])(
    'skips %s with everything under it',
    (folder) => {
      const result = runStructure([
        join(folder, 'area/one.ts'),
        join(folder, 'area/deep/two.ts'),
      ]);
      expect(result).toEqual({ status: 0, text: 'structure ok\n' });
    },
  );

  it('fails a parity/harness subfolder with 2 product files', () => {
    const result = runStructure(product('parity/harness/stack', 2));
    expect(result.status).toBe(1);
    expect(result.text).toContain(
      'parity/harness/stack: 2 product files, a subfolder holds at least 3',
    );
  });

  it('does not count test files toward the minimum', () => {
    const result = runStructure([
      ...product('src/part', 2),
      'src/part/a.spec.ts',
      'src/part/b.test.ts',
    ]);
    expect(result.status).toBe(1);
    expect(result.text).toContain('src/part: 2 product files');
  });

  it('fails a folder with only test files and subfolders', () => {
    const result = runStructure([
      'src/mixed/a.spec.ts',
      ...product('src/mixed/inner', 3),
    ]);
    expect(result.status).toBe(1);
    expect(result.text).toContain('src/mixed: 0 product files');
  });

  it('skips a fixtures folder with 1 file', () => {
    const result = runStructure([
      ...product('src/part', 3),
      'src/part/fixtures/one.ts',
    ]);
    expect(result).toEqual({ status: 0, text: 'structure ok\n' });
  });

  it('fails 13 product files in a folder', () => {
    const result = runStructure(product('src/big', 13));
    expect(result.status).toBe(1);
    expect(result.text).toContain('src/big: 13 product files, at most 12');
  });

  it('fails a folder named utils', () => {
    const result = runStructure(product('src/utils', 3));
    expect(result.status).toBe(1);
    expect(result.text).toContain('src/utils: grab-bag folder name');
  });

  it('fails a file whose name repeats its folder', () => {
    const result = runStructure([
      ...product('src/orders', 2),
      'src/orders/orders.ts',
    ]);
    expect(result.status).toBe(1);
    expect(result.text).toContain('file name repeats its folder "orders"');
  });
});
