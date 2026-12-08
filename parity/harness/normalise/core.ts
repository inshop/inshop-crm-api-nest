import type { Rule } from './rule.ts';

export type Json =
  null | boolean | number | string | Json[] | { [key: string]: Json };

export const coreRules: Rule[] = [
  { claim: 'jwt', placeholder: 'jwt' },
  { claim: 'refresh_token', placeholder: 'refresh_token' },
];

const JWT = /eyJ[\w-]+\.[\w-]+\.[\w-]+/g;
const REFRESH_TOKEN_KEYS = ['refresh_token', 'refreshToken'];
const REFRESH_TOKEN_HEX = /^[0-9a-f]{128}$/;

/** Gives equal values of one kind equal numbers, in the order first seen. */
export function numberer(): (kind: string, value: string) => string {
  const seen = new Map<string, Map<string, number>>();
  return (kind, value) => {
    const numbers = seen.get(kind) ?? new Map<string, number>();
    seen.set(kind, numbers);
    const number = numbers.get(value) ?? numbers.size + 1;
    numbers.set(value, number);
    return `<${kind}:${String(number)}>`;
  };
}

/** Rewrites every string of the record, walking keys in sorted order. */
export function mapStrings(
  value: Json,
  visit: (text: string, key: string | undefined) => string,
  key?: string,
): Json {
  if (typeof value === 'string') {
    return visit(value, key);
  }
  if (Array.isArray(value)) {
    return value.map((item) => mapStrings(item, visit, key));
  }
  if (value !== null && typeof value === 'object') {
    const result: { [key: string]: Json } = {};
    for (const name of Object.keys(value).sort()) {
      result[name] = mapStrings(value[name] ?? null, visit, name);
    }
    return result;
  }
  return value;
}

export function normaliseCore(record: Json): Json {
  const placeholder = numberer();
  return mapStrings(record, (text, key) => {
    if (
      (key !== undefined && REFRESH_TOKEN_KEYS.includes(key)) ||
      REFRESH_TOKEN_HEX.test(text)
    ) {
      return placeholder('refresh_token', text);
    }
    return text.replace(JWT, (token) => placeholder('jwt', token));
  });
}
