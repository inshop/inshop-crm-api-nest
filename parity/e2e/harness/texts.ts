import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { formatGolden } from '../../harness/golden/format.ts';
import { normalise } from '../../harness/normalise/registry.ts';
import type { Rule } from '../../harness/normalise/rule.ts';

/** What a capture reads from a page: where it is and the visible texts, line by line. */
export type PageRecord = {
  origin: string;
  path: string;
  title: string;
  texts: string[];
};

export type TextsMeta = {
  test: string;
  rows: string[];
  screen: string;
  state: string;
  width: number;
};

/** The page record with the registry's rules applied, the same way for both targets. */
export function normalisePage(record: PageRecord, rules: Rule[]): PageRecord {
  return normalise(record, rules) as PageRecord;
}

/** The text of a texts golden: the normalised page under its metadata, sorted and formatted. */
export function textsGolden(page: PageRecord, meta: TextsMeta): string {
  return formatGolden({ meta, ...page });
}

export function goldenTextsPath(
  goldenDir: string,
  screen: string,
  state: string,
  width: number,
): string {
  return join(goldenDir, 'e2e', screen, `${state}-${String(width)}.json`);
}

export async function readTextsGolden(path: string): Promise<string> {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new Error(`Golden file is missing: ${path}`);
    }
    throw error;
  }
}

/** The visible texts a rule rewrote, as the page shows them. */
export function changedTexts(raw: string[], normalised: string[]): string[] {
  return raw.filter((text, index) => normalised[index] !== text);
}
