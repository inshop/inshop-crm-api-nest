import type { Json } from '../../harness/normalise/core.ts';
import { request } from '../../harness/target.ts';

/** One API request; a token is sent as a bearer and a body as JSON. */
export function send(
  path: string,
  token: string | undefined,
  method = 'GET',
  body?: Json,
): Promise<Response> {
  return request(path, {
    method,
    headers: {
      ...(token === undefined ? {} : { authorization: `Bearer ${token}` }),
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
