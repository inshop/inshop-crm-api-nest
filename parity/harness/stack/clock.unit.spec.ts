import { readParitySettings } from '../settings.ts';
import { clockEnv, clockInstant } from './clock.ts';

describe('clockEnv', () => {
  const settings = readParitySettings({ PARITY_CLOCK: '2030-02-03 04:05:06' });

  it('freezes the clock for a process', () => {
    const env = clockEnv(settings, {});
    expect(env.LD_PRELOAD).toMatch(/libfaketime\.so\.1$/);
    expect(env.FAKETIME).toBe('2030-02-03 04:05:06');
    expect(env.FAKETIME_DONT_FAKE_MONOTONIC).toBe('1');
    expect(env.TZ).toBe('UTC');
  });

  it('keeps the base environment', () => {
    expect(clockEnv(settings, { PATH: '/bin', EXTRA: 'x' })).toMatchObject({
      PATH: '/bin',
      EXTRA: 'x',
    });
  });

  it('overrides base values of the clock keys', () => {
    const env = clockEnv(settings, {
      FAKETIME: '@2000-01-01 00:00:00',
      TZ: 'Europe/Berlin',
      LD_PRELOAD: '/other.so',
    });
    expect(env.FAKETIME).toBe('2030-02-03 04:05:06');
    expect(env.TZ).toBe('UTC');
    expect(env.LD_PRELOAD).toMatch(/libfaketime\.so\.1$/);
  });

  it('gives the fixed clock as a UTC instant', () => {
    expect(clockInstant(settings).toISOString()).toBe(
      '2030-02-03T04:05:06.000Z',
    );
  });
});
