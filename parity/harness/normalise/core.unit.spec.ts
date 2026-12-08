import { coreRules, normaliseCore } from './core.ts';
import type { Json } from './core.ts';
import { loadRules, normalise } from './registry.ts';

const jwt = 'eyJhbGciOiJSUzI1NiJ9.eyJ1c2VyIjoxfQ.c2lnbmF0dXJl';
const other = 'eyJhbGciOiJSUzI1NiJ9.eyJ1c2VyIjoyfQ.b3RoZXI';
const refresh = 'a'.repeat(128);
const bcrypt = '$2y$13$OSbC5Dr/KrkIz5YO0SKIreOp9ShUSips8dGYrerLbecNomga9AiNS';
const bcryptB = `$2b$10$${'Ab./9'.repeat(10)}xyz`;
const argon2i =
  '$argon2i$v=19$m=65536,t=4,p=1$c29tZXNhbHQ$RdescudvJCsgt3ub+b+dWRWJTmaaJObG';
const argon2id =
  '$argon2id$v=19$m=65536,t=4,p=1$c29tZXNhbHQ$RdescudvJCsgt3ub+b+dWRWJTmaaJObG';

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

  it('replaces every stored password hash format with one placeholder', () => {
    const record: Json = {
      response: { body: { password: bcrypt } },
      database: {
        user: [{ password: bcryptB }, { stored: argon2i }],
        client: [{ password: argon2id }],
      },
    };
    expect(normaliseCore(record)).toEqual({
      database: {
        client: [{ password: '<password_hash>' }],
        user: [{ password: '<password_hash>' }, { stored: '<password_hash>' }],
      },
      response: { body: { password: '<password_hash>' } },
    });
  });

  it('gives two different hashes the same placeholder', () => {
    expect(normaliseCore({ a: bcrypt, b: bcryptB })).toEqual({
      a: '<password_hash>',
      b: '<password_hash>',
    });
  });

  it('leaves values that are not a whole hash', () => {
    const record = {
      password: 'demo',
      empty: '',
      short: '$2y$13$abc',
      partial: '$argon2id$v=19$m=65536',
      noDollar: `2y$13$${'a'.repeat(53)}`,
      embedded: `hash=${bcrypt}`,
    };
    expect(normaliseCore(record)).toEqual(record);
  });
});

describe('the password hash rule with the area rules', () => {
  it('claims password_hash, which no area file claims', async () => {
    expect(coreRules.map((rule) => rule.claim)).toContain('password_hash');
    await expect(loadRules()).resolves.toBeInstanceOf(Array);
  });

  it('works beside an area rule on one record', async () => {
    const record = {
      response: { body: { token: jwt } },
      database: {
        user: [{ password: bcrypt, username: 'demo' }],
        client: [{ password: argon2id }],
        reset_password: [{ token: 'ab12'.repeat(16) }],
      },
    };
    expect(normalise(record, await loadRules())).toEqual({
      database: {
        client: [{ password: '<password_hash>' }],
        reset_password: [{ token: '<reset_token:1>' }],
        user: [{ password: '<password_hash>', username: 'demo' }],
      },
      response: { body: { token: '<jwt:1>' } },
    });
  });
});
