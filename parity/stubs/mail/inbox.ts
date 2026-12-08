import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  readParitySettings,
  type ParitySettings,
} from '../../harness/settings.ts';

interface Mail {
  from: string;
  to: string[];
  subject: string;
  body: string;
}

function inboxPath(settings: ParitySettings): string {
  return join(settings.runDir, 'mail.jsonl');
}

export async function appendMail(
  mail: Mail,
  settings: ParitySettings = readParitySettings(),
): Promise<void> {
  await mkdir(settings.runDir, { recursive: true });
  await appendFile(inboxPath(settings), `${JSON.stringify(mail)}\n`);
}

export async function readMail(
  settings: ParitySettings = readParitySettings(),
): Promise<Mail[]> {
  let text: string;
  try {
    text = await readFile(inboxPath(settings), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw error;
  }
  return text
    .split('\n')
    .filter((line) => line !== '')
    .map((line) => JSON.parse(line) as Mail);
}

export async function clearMail(
  settings: ParitySettings = readParitySettings(),
): Promise<void> {
  await mkdir(settings.runDir, { recursive: true });
  await writeFile(inboxPath(settings), '');
}
