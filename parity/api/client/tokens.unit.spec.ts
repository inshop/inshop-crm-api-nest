import { createSign, createVerify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readParitySettings } from '../../harness/settings.ts';
import { BAD_TOKEN, expiredToken } from './tokens.ts';

const FIXTURES = new URL('../../fixtures/jwt/', import.meta.url);

function part(token: string, index: number): Record<string, unknown> {
  const text = token.split('.')[index] ?? '';
  return JSON.parse(Buffer.from(text, 'base64url').toString('utf8')) as Record<
    string,
    unknown
  >;
}

function buildToken(claims: Record<string, unknown>): string {
  const encode = (value: unknown): string =>
    Buffer.from(JSON.stringify(value)).toString('base64url');
  const input = `${encode({ typ: 'JWT', alg: 'RS256' })}.${encode(claims)}`;
  const signature = createSign('RSA-SHA256')
    .update(input)
    .sign(readFileSync(new URL('private.pem', FIXTURES)))
    .toString('base64url');
  return `${input}.${signature}`;
}

describe('expiredToken', () => {
  const clock = Date.parse(`${readParitySettings().clock.replace(' ', 'T')}Z`);
  const original = buildToken({
    username: 'demo',
    roles: ['ROLE_USER'],
    iat: clock / 1000,
    exp: clock / 1000 + 3600,
  });
  const expired = expiredToken(original);

  it('keeps the claims and the header', () => {
    expect(part(expired, 0)).toEqual(part(original, 0));
    expect(part(expired, 1)).toMatchObject({
      username: 'demo',
      roles: ['ROLE_USER'],
    });
  });

  it('expires before the fixed clock', () => {
    expect(Number(part(expired, 1).exp)).toBeLessThan(clock / 1000);
  });

  it('verifies against the public key', () => {
    const [header, payload, signature] = expired.split('.');
    const valid = createVerify('RSA-SHA256')
      .update(`${header ?? ''}.${payload ?? ''}`)
      .verify(
        readFileSync(new URL('public.pem', FIXTURES)),
        Buffer.from(signature ?? '', 'base64url'),
      );
    expect(valid).toBe(true);
  });

  it('is not the same token as the bad token', () => {
    expect(BAD_TOKEN.split('.')).toHaveLength(1);
  });
});
