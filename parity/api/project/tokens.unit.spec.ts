import { createPublicKey, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readParitySettings } from '../../harness/settings.ts';
import { BAD_TOKEN, bearer, expiredToken } from './tokens.ts';

describe('expiredToken', () => {
  const [header = '', payload = '', signature = ''] = expiredToken().split('.');

  it('is signed by the legacy test key', () => {
    const valid = verify(
      'RSA-SHA256',
      Buffer.from(`${header}.${payload}`),
      createPublicKey(readFileSync('parity/fixtures/jwt/public.pem')),
      Buffer.from(signature, 'base64url'),
    );
    expect(valid).toBe(true);
  });

  it('ran out before the fixed clock', () => {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString()) as {
      exp: number;
      username: string;
    };
    const clock = Date.parse(
      `${readParitySettings().clock.replace(' ', 'T')}Z`,
    );
    expect(claims.exp * 1000).toBeLessThan(clock);
    expect(claims.username).toBe('demo');
  });
});

describe('bearer', () => {
  it('prefixes the token for an authorization header', () => {
    expect(bearer(BAD_TOKEN)).toBe(`Bearer ${BAD_TOKEN}`);
  });
});
