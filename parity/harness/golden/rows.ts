const ROW_TAG = /\[P:([^\]]+)\]/g;

/** The ids of every [P:<id>] tag of a test title, in order. */
export function rowIds(title: string): string[] {
  return Array.from(title.matchAll(ROW_TAG), (tag) => (tag[1] ?? '').trim());
}
