import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { coreRules, mapStrings, normaliseCore, numberer } from './core.ts';
import type { Json } from './core.ts';
import type { Rule } from './rule.ts';

const AREA_FOLDERS = ['api', 'e2e'];

async function ruleFiles(root: string): Promise<string[]> {
  const files: string[] = [];
  for (const folder of AREA_FOLDERS) {
    const base = join(root, 'parity', folder);
    if (!existsSync(base)) {
      continue;
    }
    const areas = (await readdir(base)).sort();
    for (const area of areas) {
      const file = join(base, area, 'normalise.ts');
      if (existsSync(file)) {
        files.push(file);
      }
    }
  }
  return files;
}

async function readRules(file: string): Promise<Rule[]> {
  const loaded = (await import(pathToFileURL(file).href)) as {
    default?: unknown;
  };
  if (!Array.isArray(loaded.default)) {
    throw new Error(`${file} must default-export a Rule[]`);
  }
  return loaded.default as Rule[];
}

export async function loadRules(root: string = process.cwd()): Promise<Rule[]> {
  const owners = new Map<string, string>(
    coreRules.map((rule) => [rule.claim, 'the core (core.ts)']),
  );
  const rules: Rule[] = [];
  for (const file of await ruleFiles(root)) {
    for (const rule of await readRules(file)) {
      const owner = owners.get(rule.claim);
      if (owner !== undefined) {
        throw new Error(
          `Two rules claim "${rule.claim}": ${owner} and ${file}`,
        );
      }
      owners.set(rule.claim, file);
      rules.push(rule);
    }
  }
  return rules;
}

function applyRule(record: Json, rule: Rule): Json {
  const placeholder = numberer();
  return mapStrings(record, (text, key) =>
    key === rule.claim && (rule.match?.(text) ?? true)
      ? placeholder(rule.placeholder, text)
      : text,
  );
}

export function normalise(record: Json, rules: Rule[]): Json {
  return rules.reduce(applyRule, normaliseCore(record));
}
