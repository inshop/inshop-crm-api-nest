import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readParitySettings } from '../settings.ts';
import { run, stop } from './processes.ts';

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

describe('stop', () => {
  it('does not wait for a process that exited but was never reaped', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'parity-zombie-'));
    const settings = readParitySettings({ PARITY_RUN_DIR: dir });
    // `true` exits at once; its parent, the exec'd sleep, never reaps it.
    const parent = spawn('sh', ['-c', 'true & echo $!; exec sleep 30']);
    const [first] = (await once(parent.stdout, 'data')) as [Buffer];
    writeFileSync(join(dir, 'zombie.pid'), String(first).trim());
    const started = Date.now();
    await stop('zombie', settings);
    parent.kill();
    rmSync(dir, { recursive: true, force: true });
    expect(Date.now() - started).toBeLessThan(5000);
  });

  it('never signals our own process group for an empty pid file', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'parity-empty-pid-'));
    const settings = readParitySettings({ PARITY_RUN_DIR: dir });
    writeFileSync(join(dir, 'empty.pid'), '');
    const received: string[] = [];
    const listener = (signal: string): number => received.push(signal);
    process.on('SIGTERM', listener);
    await stop('empty', settings);
    process.off('SIGTERM', listener);
    const left = existsSync(join(dir, 'empty.pid'));
    rmSync(dir, { recursive: true, force: true });
    expect(received).toEqual([]);
    expect(left).toBe(false);
  });
});
