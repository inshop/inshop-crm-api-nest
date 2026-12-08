import { readParitySettings } from '../settings.ts';
import { run } from './processes.ts';

describe('run environment', () => {
  const settings = readParitySettings({ PARITY_CLOCK: '2030-02-03 04:05:06' });
  const saved = { ...process.env };

  afterEach(() => {
    process.env = { ...saved };
  });

  it('lets the caller win over the parent and the clock win over both', async () => {
    process.env.PARITY_PROBE = 'from-parent';
    process.env.FAKETIME = 'from-parent';
    const output = await run('env', [], settings, {
      env: { PARITY_PROBE: 'from-caller', FAKETIME: 'from-caller' },
    });
    expect(output).toContain('PARITY_PROBE=from-caller\n');
    expect(output).toContain('FAKETIME=2030-02-03 04:05:06\n');
  });
});
