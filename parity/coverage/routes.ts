/** The router table made by `npm run parity:routes` from the legacy API. */
export const ROUTES_PATH = 'parity/coverage/legacy-routes.txt';

// A table row: Name, Method, Scheme, Host and Path, separated by spaces. The header row starts
// with "Name" and the separator rows with dashes, so neither matches.
const ROW = /^\s*(?!Name\s)\w\S*\s+(\S+)\s+\S+\s+\S+\s+(\S+)\s*$/;

/** The row ids (`api:<METHOD> <path>`) of a `debug:router` table, one per method, in dump order. */
export function routeIds(dump: string): string[] {
  return dump.split('\n').flatMap((line) => {
    const [, methods = '', path = ''] = ROW.exec(line) ?? [];
    return methods === ''
      ? []
      : methods.split('|').map((method) => `api:${method} ${path}`);
  });
}
