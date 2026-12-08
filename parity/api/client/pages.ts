import type { Json } from '../../harness/normalise/core.ts';
import { send } from './send.ts';

async function totalItems(path: string, token: string): Promise<number> {
  const body = (await (await send(path, token)).json()) as {
    'hydra:totalItems'?: number;
  };
  return body['hydra:totalItems'] ?? 0;
}

/** POSTs through the API until the collection holds at least the minimum of items. */
export async function fillCollection(
  path: string,
  token: string,
  minimum: number,
  body: (index: number) => Json,
): Promise<void> {
  for (let index = await totalItems(path, token); index < minimum; index += 1) {
    const response = await send(path, token, 'POST', body(index));
    if (!response.ok) {
      throw new Error(
        `fill of ${path} failed with status ${String(response.status)}`,
      );
    }
  }
}
