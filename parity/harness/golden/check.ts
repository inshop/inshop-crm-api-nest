import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { Json } from '../normalise/core.ts';
import { loadRules, normalise } from '../normalise/registry.ts';
import type { Rule } from '../normalise/rule.ts';
import { readParitySettings } from '../settings.ts';
import type { ParitySettings } from '../settings.ts';
import { formatGolden } from './format.ts';
import { assertRecordAllowed } from './guard.ts';
import { rowIds } from './rows.ts';

let rules: Promise<Rule[]> | undefined;

function goldenPath(
  settings: ParitySettings,
  area: string,
  title: string,
): string {
  const slug = title
    .replace(/\[P:[^\]]*\]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return join(settings.goldenDir, 'api', area, `${slug}.json`);
}

async function readExpected(path: string): Promise<string> {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new Error(`Golden file is missing: ${path}`);
    }
    throw error;
  }
}

export async function checkGolden(
  area: string,
  title: string,
  record: Json,
  settings: ParitySettings = readParitySettings(),
): Promise<{ actual: string; expected: string }> {
  rules ??= loadRules();
  const normalised = normalise(record, await rules);
  const actual = formatGolden({
    meta: { test: title, rows: rowIds(title) },
    ...(normalised as { [key: string]: Json }),
  });
  assertRecordAllowed(settings);
  const path = goldenPath(settings, area, title);
  if (settings.mode === 'record') {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, actual);
    return { actual, expected: actual };
  }
  return { actual, expected: await readExpected(path) };
}
