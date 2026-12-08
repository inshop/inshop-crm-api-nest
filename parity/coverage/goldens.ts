import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

interface GoldenMeta {
  meta?: { rows?: unknown };
}

function goldenFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      return goldenFiles(path);
    }
    return path.endsWith('.json') ? [path] : [];
  });
}

/** Each row id that a golden under goldenDir records (meta.rows), with the paths of those goldens. */
export function goldenRows(goldenDir: string): Map<string, string[]> {
  const rows = new Map<string, string[]>();
  for (const path of goldenFiles(goldenDir)) {
    const golden = JSON.parse(readFileSync(path, 'utf8')) as GoldenMeta;
    const ids = golden.meta?.rows;
    for (const id of Array.isArray(ids) ? (ids as unknown[]) : []) {
      if (typeof id === 'string') {
        rows.set(id, [...(rows.get(id) ?? []), path]);
      }
    }
  }
  return rows;
}
