import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readParitySettings } from '../../harness/settings.ts';

const PRIVATE_KEY = 'parity/fixtures/jwt/private.pem';
const HOUR_SECONDS = 3600;

/** A string that is not a JWT at all. */
export const BAD_TOKEN = 'not.a.token';

export function bearer(token: string): string {
  return `Bearer ${token}`;
}

function segment(value: object): string {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

/** A token of the user demo that the legacy signing key signed and that ran out an hour before the fixed clock. */
export function expiredToken(): string {
  const { clock } = readParitySettings();
  const now = Date.parse(`${clock.replace(' ', 'T')}Z`) / 1000;
  const unsigned = `${segment({ typ: 'JWT', alg: 'RS256' })}.${segment({
    iat: now - 24 * HOUR_SECONDS,
    exp: now - HOUR_SECONDS,
    roles: [],
    username: 'demo',
  })}`;
  const signature = sign(
    'RSA-SHA256',
    Buffer.from(unsigned),
    createPrivateKey(readFileSync(PRIVATE_KEY)),
  );
  return `${unsigned}.${signature.toString('base64url')}`;
}
