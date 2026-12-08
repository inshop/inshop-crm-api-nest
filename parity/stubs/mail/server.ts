import type { Readable } from 'node:stream';
import { SMTPServer } from 'smtp-server';
import type { ParitySettings } from '../../harness/settings.ts';
import { appendMail } from './inbox.ts';
import { parseMessage } from './message.ts';

export interface MailStub {
  close(): Promise<void>;
}

async function readStream(stream: Readable): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk as Uint8Array));
  }
  return Buffer.concat(chunks);
}

export async function startMailStub(
  settings: ParitySettings,
): Promise<MailStub> {
  const server = new SMTPServer({
    authOptional: true,
    allowInsecureAuth: true,
    disabledCommands: ['STARTTLS'],
    onAuth: (_auth, _session, callback) => {
      callback(null, { user: 'parity' });
    },
    onMailFrom: (_address, _session, callback) => {
      callback();
    },
    onRcptTo: (_address, _session, callback) => {
      callback();
    },
    onData: (stream, session, callback) => {
      readStream(stream)
        .then(async (raw) => {
          const { subject, body } = parseMessage(raw);
          await appendMail(
            {
              from:
                session.envelope.mailFrom === false
                  ? ''
                  : session.envelope.mailFrom.address,
              to: session.envelope.rcptTo.map((rcpt) => rcpt.address),
              subject,
              body,
            },
            settings,
          );
          callback();
        })
        .catch((error: unknown) => {
          callback(error instanceof Error ? error : new Error(String(error)));
        });
    },
  });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(settings.mailPort, '127.0.0.1', () => {
      server.off('error', reject);
      resolve();
    });
  });
  return {
    close: () =>
      new Promise<void>((resolve) => {
        server.close(() => {
          resolve();
        });
      }),
  };
}
