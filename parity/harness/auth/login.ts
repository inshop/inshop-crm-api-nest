import { request } from '../target.ts';
import { credentialsForGroup, credentialsForRole } from './grant.ts';
import type { Credentials } from './grant.ts';
import { users } from './principals.ts';

export interface Login {
  token: string;
  refreshToken: string;
}

class LoginError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`login failed with status ${String(status)}`);
    this.status = status;
  }
}

const cache = new Map<string, Promise<Login>>();

async function post({ username, password }: Credentials): Promise<Login> {
  const response = await request('/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) throw new LoginError(response.status);
  const body = (await response.json()) as {
    token: string;
    refresh_token: string;
  };
  return { token: body.token, refreshToken: body.refresh_token };
}

function loginWith(credentials: Credentials): Promise<Login> {
  const known = cache.get(credentials.username);
  if (known) return known;
  const pending = post(credentials);
  cache.set(credentials.username, pending);
  pending.catch(() => cache.delete(credentials.username));
  return pending;
}

export function loginAsUser(username: string): Promise<Login> {
  const user = users.find((candidate) => candidate.username === username);
  if (!user)
    return Promise.reject(new Error(`unknown fixture user ${username}`));
  return loginWith(user);
}

export async function loginAsGroup(groupName: string): Promise<Login> {
  return loginWith(await credentialsForGroup(groupName));
}

export async function loginAsRole(roleName: string): Promise<Login> {
  return loginWith(await credentialsForRole(roleName));
}
