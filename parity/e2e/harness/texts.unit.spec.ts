import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Rule } from '../../harness/normalise/rule.ts';
import {
  changedTexts,
  goldenTextsPath,
  normalisePage,
  readTextsGolden,
  textsGolden,
} from './texts.ts';
import type { PageRecord, TextsMeta } from './texts.ts';

const rules: Rule[] = [
  {
    claim: 'texts',
    placeholder: 'clock',
    match: (value) => /^\d\d:\d\d$/.test(value),
  },
];

const page: PageRecord = {
  origin: 'http://127.0.0.1:8089',
  path: '/dashboard',
  title: 'Dashboard',
  texts: ['Sign in', '10:00', 'Sign out'],
};

const meta: TextsMeta = {
  test: '[P:screen:login:form] empty',
  rows: ['screen:login:form'],
  screen: 'login',
  state: 'empty',
  width: 390,
};

describe('texts golden', () => {
  it('rewrites a text a rule claims and keeps the others', () => {
    expect(normalisePage(page, rules).texts).toEqual([
      'Sign in',
      '<clock:1>',
      'Sign out',
    ]);
  });

  it('names the texts a rule rewrote', () => {
    const normalised = normalisePage(page, rules);
    expect(changedTexts(page.texts, normalised.texts)).toEqual(['10:00']);
  });

  it('keeps the row ids, the path and the width in the golden', () => {
    const golden = JSON.parse(textsGolden(page, meta)) as {
      meta: TextsMeta;
      path: string;
    };
    expect(golden.meta.rows).toEqual(['screen:login:form']);
    expect(golden.meta.width).toBe(390);
    expect(golden.path).toBe('/dashboard');
  });

  it('puts the golden under the screen with the state and the width', () => {
    expect(goldenTextsPath('parity/golden', 'login', 'empty', 390)).toBe(
      'parity/golden/e2e/login/empty-390.json',
    );
  });

  it('reads a golden and throws a clear error for a missing one', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'parity-texts-'));
    const path = join(dir, 'a.json');
    await writeFile(path, '{}\n');
    expect(await readTextsGolden(path)).toBe('{}\n');
    await expect(readTextsGolden(join(dir, 'b.json'))).rejects.toThrow(
      `Golden file is missing: ${join(dir, 'b.json')}`,
    );
  });
});
