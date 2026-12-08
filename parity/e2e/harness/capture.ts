import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { loadRules } from '../../harness/normalise/registry.ts';
import type { Rule } from '../../harness/normalise/rule.ts';
import { readParitySettings } from '../../harness/settings.ts';
import { assertScreenRecordAllowed } from './guard.ts';
import {
  changedTexts,
  goldenTextsPath,
  normalisePage,
  readTextsGolden,
  textsGolden,
} from './texts.ts';
import type { PageRecord } from './texts.ts';

let rules: Promise<Rule[]> | undefined;

async function readPage(page: Page): Promise<PageRecord> {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  const body = await page.evaluate(() => document.body.innerText);
  const url = new URL(page.url());
  return {
    origin: url.origin,
    path: url.pathname,
    title: await page.title(),
    texts: body
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line !== ''),
  };
}

/**
 * Records or compares one state of a screen at the page's width: the visible texts
 * (exactly) and a screenshot (with the values a rule replaced masked out).
 */
export async function captureState(
  page: Page,
  title: string,
  screen: string,
  state: string,
  rowIds: string[],
): Promise<void> {
  const settings = readParitySettings();
  assertScreenRecordAllowed(settings);
  const width = page.viewportSize()?.width ?? 0;
  const raw = await readPage(page);
  rules ??= loadRules();
  const normalised = normalisePage(raw, await rules);
  const actual = textsGolden(normalised, {
    test: title,
    rows: rowIds,
    screen,
    state,
    width,
  });
  const path = goldenTextsPath(settings.goldenDir, screen, state, width);
  if (settings.mode === 'record') {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, actual);
  } else {
    expect(actual).toBe(await readTextsGolden(path));
  }
  await expect(page).toHaveScreenshot(
    [screen, `${state}-${String(width)}.png`],
    {
      fullPage: true,
      mask: changedTexts(raw.texts, normalised.texts).map((text) =>
        page.getByText(text, { exact: true }),
      ),
    },
  );
}
