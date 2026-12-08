import type { Json } from '../normalise/core.ts';

const KEPT_HEADERS = [
  'cache-control',
  'content-type',
  'location',
  'set-cookie',
  'www-authenticate',
];

interface Extras {
  /** The rows a write touched, by table, each ordered by primary key. */
  database?: Json;
  /** The mails the stub recorded. */
  mail?: Json;
}

export async function capture(
  response: Response,
  extras: Extras = {},
): Promise<{ [key: string]: Json }> {
  const headers: { [key: string]: Json } = {};
  for (const name of KEPT_HEADERS) {
    const value = response.headers.get(name);
    if (value !== null) {
      headers[name] = value;
    }
  }
  const text = await response.text();
  let body: Json = text;
  try {
    body = JSON.parse(text) as Json;
  } catch {
    // Not JSON: the golden keeps the text.
  }
  return {
    response: { status: response.status, headers, body },
    ...(extras.database === undefined ? {} : { database: extras.database }),
    ...(extras.mail === undefined ? {} : { mail: extras.mail }),
  };
}
