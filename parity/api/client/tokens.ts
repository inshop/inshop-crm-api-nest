import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readParitySettings } from '../../harness/settings.ts';

const PRIVATE_KEY = new URL('../../fixtures/jwt/private.pem', import.meta.url);
const HOUR_IN_SECONDS = 3600;

/** A bearer value that is not a JWT. */
export const BAD_TOKEN = 'not-a-jwt';

function encode(value: unknown): string {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

/** The same token with iat and exp one hour before the parity clock, signed again RS256. */
export function expiredToken(token: string): string {
  const [header = '', payload = ''] = token.split('.');
  const claims = JSON.parse(
    Buffer.from(payload, 'base64url').toString('utf8'),
  ) as Record<string, unknown>;
  const clock = Date.parse(`${readParitySettings().clock.replace(' ', 'T')}Z`);
  const expiry = Math.floor(clock / 1000) - HOUR_IN_SECONDS;
  const signingInput = `${header}.${encode({ ...claims, iat: expiry - HOUR_IN_SECONDS, exp: expiry })}`;
  const signature = createSign('RSA-SHA256')
    .update(signingInput)
    .sign(readFileSync(PRIVATE_KEY))
    .toString('base64url');
  return `${signingInput}.${signature}`;
}
