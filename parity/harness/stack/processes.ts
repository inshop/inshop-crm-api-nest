import { execFile, spawn } from 'node:child_process';
import {
  closeSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { connect } from 'node:net';
import { join } from 'node:path';
import type { ParitySettings } from '../settings.ts';
import { clockEnv } from './clock.ts';

const POLL_MS = 100;
const WAIT_LIMIT_MS = 60_000;
const MAX_OUTPUT = 64 * 1024 * 1024;

export interface ProcessOptions {
  port?: number;
  env?: NodeJS.ProcessEnv;
  cwd?: string;
}

// The caller's env wins over the parent's; the clock keys win over both.
function stackEnv(
  settings: ParitySettings,
  options: ProcessOptions,
): NodeJS.ProcessEnv {
  return clockEnv(settings, { ...process.env, ...options.env });
}

// A zombie has exited but nobody has reaped it yet (a container without an init).
function isZombie(pid: number): boolean {
  try {
    const stat = readFileSync(`/proc/${String(pid)}/stat`, 'utf8');
    return stat.slice(stat.lastIndexOf(')') + 2).startsWith('Z');
  } catch {
    return false;
  }
}

function isAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return !isZombie(pid);
  } catch {
    return false;
  }
}

function pause(): Promise<void> {
  return new Promise((done) => setTimeout(done, POLL_MS));
}

function accepts(port: number): Promise<boolean> {
  return new Promise((done) => {
    const socket = connect(port, '127.0.0.1');
    socket.once('connect', () => {
      socket.destroy();
      done(true);
    });
    socket.once('error', () => {
      socket.destroy();
      done(false);
    });
  });
}

async function waitForPort(
  pid: number,
  port: number,
  logPath: string,
): Promise<void> {
  const deadline = Date.now() + WAIT_LIMIT_MS;
  while (!(await accepts(port))) {
    if (!isAlive(pid)) {
      throw new Error(`process ${String(pid)} exited early, see ${logPath}`);
    }
    if (Date.now() > deadline) {
      throw new Error(`port ${String(port)} did not open, see ${logPath}`);
    }
    await pause();
  }
}

/** Starts a detached process on the fixed clock, with its pid and log under the run dir. */
export async function start(
  name: string,
  command: string,
  args: string[],
  settings: ParitySettings,
  options: ProcessOptions = {},
): Promise<void> {
  mkdirSync(settings.runDir, { recursive: true });
  const logPath = join(settings.runDir, `${name}.log`);
  const log = openSync(logPath, 'a');
  const child = spawn(command, args, {
    cwd: options.cwd,
    detached: true,
    env: stackEnv(settings, options),
    stdio: ['ignore', log, log],
  });
  closeSync(log);
  // A failed spawn is reported below through the missing pid, not as an unhandled event.
  child.once('error', () => undefined);
  const pid = child.pid;
  if (pid === undefined) {
    throw new Error(`could not start ${name}, see ${logPath}`);
  }
  child.unref();
  writeFileSync(join(settings.runDir, `${name}.pid`), String(pid));
  if (options.port !== undefined) {
    await waitForPort(pid, options.port, logPath);
  }
}

/** Runs a command to its end on the fixed clock and resolves its output. */
export function run(
  command: string,
  args: string[],
  settings: ParitySettings,
  options: ProcessOptions = {},
): Promise<string> {
  return new Promise((done, fail) => {
    execFile(
      command,
      args,
      {
        cwd: options.cwd,
        env: stackEnv(settings, options),
        maxBuffer: MAX_OUTPUT,
      },
      (error, stdout, stderr) => {
        if (error) {
          fail(new Error(`${command} failed: ${stderr || error.message}`));
        } else {
          done(stdout);
        }
      },
    );
  });
}

/** Stops the process group of <name>.pid and removes the pid file. */
export async function stop(
  name: string,
  settings: ParitySettings,
): Promise<void> {
  const pidPath = join(settings.runDir, `${name}.pid`);
  let pid: number;
  try {
    pid = Number(readFileSync(pidPath, 'utf8'));
  } catch {
    return;
  }
  if (!Number.isInteger(pid) || pid <= 0) {
    // an empty or damaged pid file must never signal pid 0, which is our own process group
    rmSync(pidPath, { force: true });
    return;
  }
  try {
    process.kill(-pid, 'SIGTERM');
  } catch {
    // the process is already gone
  }
  const deadline = Date.now() + WAIT_LIMIT_MS;
  while (isAlive(pid) && Date.now() < deadline) {
    await pause();
  }
  rmSync(pidPath, { force: true });
}

/** Stops every process that has a pid file under the run dir. */
export async function stopAll(settings: ParitySettings): Promise<void> {
  let files: string[];
  try {
    files = readdirSync(settings.runDir);
  } catch {
    return;
  }
  for (const file of files.filter((entry) => entry.endsWith('.pid'))) {
    await stop(file.slice(0, -'.pid'.length), settings);
  }
}
