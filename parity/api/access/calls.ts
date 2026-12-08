export interface Call {
  /** The row id of the route, `api:<METHOD> <path>`, as the dump lists it. */
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  headers: Record<string, string>;
  body?: string;
}

const LD_JSON = 'application/ld+json';
const WRITE_ORDER = ['POST', 'PUT', 'DELETE'];

// Every resource of parity/fixtures/legacy.sql has a row with id 1, except the
// labels, which matrix.spec.ts seeds. The legacy API loads an item before it
// checks access, so id 1 reaches the check.
// An unknown token and a history entity stand for values no fixture holds.
const PARAMS: Record<string, string> = {
  _format: 'jsonld',
  id: '1',
  documents: '1',
  index: 'index',
  shortName: 'Entrypoint',
  token: 'parity-unknown-token',
  entity: 'File',
  entityId: '1',
};

function fill(template: string): string {
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = PARAMS[name];
    if (value === undefined) throw new Error(`no value for {${name}}`);
    return value;
  });
}

function callFor(id: string): Call {
  const [, route = '', template = ''] = /^api:(\S+) (.+)$/.exec(id) ?? [];
  const method = route === 'ANY' ? 'GET' : route;
  if (!['GET', 'POST', 'PUT', 'DELETE'].includes(method)) {
    throw new Error(`unsupported route id ${id}`);
  }
  const write = method === 'POST' || method === 'PUT';
  return {
    id,
    method: method as Call['method'],
    path: fill(template),
    headers: { accept: LD_JSON, 'content-type': LD_JSON },
    ...(write ? { body: '{}' } : {}),
  };
}

function rank(call: Call): number {
  return WRITE_ORDER.indexOf(call.method) + 1;
}

/** The calls of the routes: safe calls first, then POST, PUT and DELETE, each in dump order. */
export function calls(ids: string[]): Call[] {
  return ids
    .map((id, position) => ({ call: callFor(id), position }))
    .sort((a, b) => rank(a.call) - rank(b.call) || a.position - b.position)
    .map(({ call }) => call);
}
