import { normaliseCore } from './core.ts';
import type { Json } from './core.ts';

const jwt = 'eyJhbGciOiJSUzI1NiJ9.eyJ1c2VyIjoxfQ.c2lnbmF0dXJl';
const other = 'eyJhbGciOiJSUzI1NiJ9.eyJ1c2VyIjoyfQ.b3RoZXI';
const refresh = 'a'.repeat(128);

describe('normaliseCore', () => {
  it('numbers a JWT and a refresh token in a body, a header and a row', () => {
    const record = {
      response: {
        body: { token: jwt, refresh_token: refresh },
        headers: { 'set-cookie': `BEARER=${other}; path=/` },
      },
      database: { user: [{ refreshToken: 'abc', token: other }] },
    };
    expect(normaliseCore(record)).toEqual({
      database: {
        user: [{ refreshToken: '<refresh_token:1>', token: '<jwt:1>' }],
      },
      response: {
        body: { token: '<jwt:2>', refresh_token: '<refresh_token:2>' },
        headers: { 'set-cookie': 'BEARER=<jwt:1>; path=/' },
      },
    });
  });

  it('gives equal tokens one placeholder', () => {
    expect(normaliseCore({ a: jwt, b: [jwt, jwt] })).toEqual({
      a: '<jwt:1>',
      b: ['<jwt:1>', '<jwt:1>'],
    });
  });

  it('numbers the same whatever the key order', () => {
    const one: Json = { b: other, a: jwt };
    const two: Json = { a: jwt, b: other };
    expect(JSON.stringify(normaliseCore(one))).toBe(
      JSON.stringify(normaliseCore(two)),
    );
    expect(normaliseCore(one)).toEqual({ a: '<jwt:1>', b: '<jwt:2>' });
  });
});
