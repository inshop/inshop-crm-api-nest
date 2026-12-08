import { loginAsGroup } from '../../harness/auth/login.ts';
import type { Login } from '../../harness/auth/login.ts';
import { capture } from '../../harness/golden/capture.ts';
import { checkGolden } from '../../harness/golden/check.ts';
import { request } from '../../harness/target.ts';

type Extras = Parameters<typeof capture>[1];

/** Captures the response, then compares it with (or records) the golden of the title. */
export async function matchesGolden(
  area: string,
  title: string,
  response: Response,
  extras?: Extras,
): Promise<void> {
  const record = await capture(response, extras);
  const { actual, expected } = await checkGolden(area, title, record);
  expect(actual).toBe(expected);
}

export type LoginAs = () => Promise<Login>;

export const asDemoGroup: LoginAs = () => loginAsGroup('Demo');

/** A request of the logged-in user. */
export async function asUser(
  login: LoginAs,
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const { token } = await login();
  const headers = new Headers(init.headers);
  headers.set('authorization', `Bearer ${token}`);
  return request(path, { ...init, headers });
}

/** Records a GET of the logged-in user (the Demo group unless told otherwise). */
export async function recordGet(
  area: string,
  title: string,
  path: string,
  login: LoginAs = asDemoGroup,
): Promise<void> {
  await matchesGolden(area, title, await asUser(login, path));
}

/** The page numbers a collection offers, read from hydra:last of its first page. */
export async function pagesOf(
  path: string,
): Promise<{ first: number; middle: number; last: number; past: number }> {
  const separator = path.includes('?') ? '&' : '?';
  const response = await asUser(asDemoGroup, `${path}${separator}page=1`);
  const body = (await response.json()) as {
    'hydra:view'?: { 'hydra:last'?: string };
  };
  const last = Number(
    /page=(\d+)$/.exec(body['hydra:view']?.['hydra:last'] ?? '')?.[1] ?? 1,
  );
  return { first: 1, middle: Math.ceil(last / 2), last, past: last + 1 };
}
