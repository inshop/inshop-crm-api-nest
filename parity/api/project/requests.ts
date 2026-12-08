import { request } from '../../harness/target.ts';

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** One JSON request; `authorization` is the whole header value, left out for an anonymous call. */
export function send(
  authorization: string | undefined,
  method: Method,
  path: string,
  body?: unknown,
): Promise<Response> {
  return request(path, {
    method,
    headers: {
      'content-type': 'application/json',
      ...(authorization === undefined ? {} : { authorization }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
