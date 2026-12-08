import { mkdtemp, rm } from 'node:fs/promises';
import { createServer, connect, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  readParitySettings,
  type ParitySettings,
} from '../../harness/settings.ts';
import { clearMail, readMail } from './inbox.ts';
import { startMailStub, type MailStub } from './server.ts';

async function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const address = probe.address();
      const port =
        typeof address === 'object' && address !== null ? address.port : 0;
      probe.close(() => {
        resolve(port);
      });
    });
  });
}

function reader(socket: Socket): (code: string) => Promise<void> {
  let buffer = '';
  const waiting: (() => void)[] = [];
  socket.on('data', (chunk: Buffer) => {
    buffer += chunk.toString('utf8');
    waiting.splice(0).forEach((wake) => {
      wake();
    });
  });
  return async (code) => {
    const pattern = new RegExp(`(^|\\r\\n)${code} [^\\r\\n]*\\r\\n`);
    while (!pattern.test(buffer)) {
      await new Promise<void>((resolve) => waiting.push(resolve));
    }
    buffer = '';
  };
}

async function sendMail(
  port: number,
  rcpts: string[],
  data: string,
): Promise<void> {
  const socket = connect(port, '127.0.0.1');
  const expect = reader(socket);
  await expect('220');
  const send = async (line: string, code: string): Promise<void> => {
    socket.write(`${line}\r\n`);
    await expect(code);
  };
  await send('EHLO test', '250');
  await send(
    `AUTH PLAIN ${Buffer.from('\0user\0pass').toString('base64')}`,
    '235',
  );
  await send('MAIL FROM:<sender@example.com>', '250');
  for (const rcpt of rcpts) {
    await send(`RCPT TO:<${rcpt}>`, '250');
  }
  await send('DATA', '354');
  await send(`${data}\r\n.`, '250');
  await send('QUIT', '221');
  socket.end();
}

describe('mail stub', () => {
  let dir: string;
  let settings: ParitySettings;
  let stub: MailStub;

  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), 'mail-stub-'));
    const port = await freePort();
    settings = readParitySettings({
      PARITY_RUN_DIR: dir,
      PARITY_MAIL_PORT: String(port),
    });
    stub = await startMailStub(settings);
  });

  afterEach(async () => {
    await stub.close();
    await rm(dir, { recursive: true, force: true });
  });

  it('records sender, recipients, decoded subject and quoted-printable text', async () => {
    const data = [
      'Subject: =?UTF-8?Q?Caf=C3=A9_remind?=',
      'Content-Type: multipart/alternative; boundary="b1"',
      '',
      '--b1',
      'Content-Type: text/plain; charset=utf-8',
      'Content-Transfer-Encoding: quoted-printable',
      '',
      'Caf=C3=A9 password=',
      ' reset',
      '--b1',
      'Content-Type: text/html; charset=utf-8',
      '',
      '<p>html</p>',
      '--b1--',
    ].join('\r\n');
    await sendMail(settings.mailPort, ['a@example.com', 'b@example.com'], data);
    expect(await readMail(settings)).toEqual([
      {
        from: 'sender@example.com',
        to: ['a@example.com', 'b@example.com'],
        subject: 'Café remind',
        body: 'Café password reset',
      },
    ]);
    await clearMail(settings);
    expect(await readMail(settings)).toEqual([]);
  });

  it('decodes a base64 HTML-only mail', async () => {
    const html = Buffer.from('<p>Hello é</p>').toString('base64');
    const data = [
      'Subject: Plain',
      'Content-Type: text/html; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      html,
    ].join('\r\n');
    await sendMail(settings.mailPort, ['a@example.com'], data);
    const [mail] = await readMail(settings);
    expect(mail?.subject).toBe('Plain');
    expect(mail?.body).toBe('<p>Hello é</p>');
  });
});
