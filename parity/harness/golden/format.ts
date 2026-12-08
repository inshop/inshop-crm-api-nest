import type { Json } from '../normalise/core.ts';

function sortKeys(value: Json): Json {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, sortKeys(value[key] ?? null)]),
    );
  }
  return value;
}

/** Sorted keys at every depth, 2-space JSON and a trailing newline. */
export function formatGolden(record: Json): string {
  return `${JSON.stringify(sortKeys(record), null, 2)}\n`;
}
