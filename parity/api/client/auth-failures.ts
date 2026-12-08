import type { Json } from '../../harness/normalise/core.ts';
import { matchesGolden } from './golden.ts';
import { send } from './send.ts';
import { BAD_TOKEN, expiredToken } from './tokens.ts';

/** Registers the no token, bad token and expired token cases of one endpoint row. */
export function describeAuthFailures(
  area: string,
  tags: string,
  method: string,
  path: string,
  login: () => Promise<string>,
  body?: Json,
): void {
  it(`${tags} no token`, async () => {
    const response = await send(path, undefined, method, body);
    await matchesGolden(area, `${tags} no token`, response);
  });

  it(`${tags} bad token`, async () => {
    const response = await send(path, BAD_TOKEN, method, body);
    await matchesGolden(area, `${tags} bad token`, response);
  });

  it(`${tags} expired token`, async () => {
    const token = expiredToken(await login());
    const response = await send(path, token, method, body);
    await matchesGolden(area, `${tags} expired token`, response);
  });
}
