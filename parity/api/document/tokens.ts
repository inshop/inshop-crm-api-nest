import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loginAsGroup } from '../../harness/auth/login.ts';
import { readParitySettings } from '../../harness/settings.ts';

const PRIVATE_KEY = join(import.meta.dirname, '../../fixtures/jwt/private.pem');
const HOUR_SECONDS = 3600;

function base64Url(value: Buffer | string): string {
  return Buffer.from(value).toString('base64url');
}

/** The demo user's token with a signature that does not verify. */
export async function badToken(): Promise<string> {
  const { token } = await loginAsGroup('Demo');
  const [header, payload, signature = ''] = token.split('.');
  const swapped = (signature.startsWith('A') ? 'B' : 'A') + signature.slice(1);
  return `${header ?? ''}.${payload ?? ''}.${swapped}`;
}

/** The demo user's token, signed with the real key, that ended an hour before the fixed clock. */
export async function expiredToken(): Promise<string> {
  const { token } = await loginAsGroup('Demo');
  const [header, payload] = token.split('.');
  const claims = JSON.parse(
    Buffer.from(payload ?? '', 'base64url').toString('utf8'),
  ) as Record<string, unknown>;
  const clock =
    Date.parse(`${readParitySettings().clock.replace(' ', 'T')}Z`) / 1000;
  const expired = {
    ...claims,
    iat: clock - 2 * HOUR_SECONDS,
    exp: clock - HOUR_SECONDS,
  };
  const signingInput = `${header ?? ''}.${base64Url(JSON.stringify(expired))}`;
  const signature = createSign('RSA-SHA256')
    .update(signingInput)
    .sign(readFileSync(PRIVATE_KEY));
  return `${signingInput}.${base64Url(signature)}`;
}
