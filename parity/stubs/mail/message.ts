interface ParsedMessage {
  subject: string;
  body: string;
}

interface Part {
  headers: Map<string, string>;
  content: string;
}

function splitPart(raw: string): Part {
  const match = /\r?\n\r?\n/.exec(raw);
  const head = match === null ? raw : raw.slice(0, match.index);
  const content =
    match === null ? '' : raw.slice(match.index + match[0].length);
  const headers = new Map<string, string>();
  for (const line of head.replace(/\r?\n[ \t]+/g, ' ').split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (colon > 0) {
      const name = line.slice(0, colon).trim().toLowerCase();
      if (!headers.has(name)) {
        headers.set(name, line.slice(colon + 1).trim());
      }
    }
  }
  return { headers, content };
}

function decodeBytes(bytes: Buffer, charset: string): string {
  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return bytes.toString('utf8');
  }
}

function decodeQuotedPrintable(text: string): Buffer {
  const joined = text.replace(/=\r?\n/g, '');
  const bytes: number[] = [];
  for (let i = 0; i < joined.length; i++) {
    const hex = joined.slice(i + 1, i + 3);
    if (joined[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(hex)) {
      bytes.push(parseInt(hex, 16));
      i += 2;
    } else {
      bytes.push(...Buffer.from(joined[i] ?? '', 'latin1'));
    }
  }
  return Buffer.from(bytes);
}

function decodeEncodedWord(
  charset: string,
  encoding: string,
  text: string,
): string {
  const bytes =
    encoding.toUpperCase() === 'B'
      ? Buffer.from(text, 'base64')
      : decodeQuotedPrintable(text.replace(/_/g, ' '));
  return decodeBytes(bytes, charset);
}

function decodeSubject(value: string): string {
  return value
    .replace(/(\?=)\s+(?==\?)/g, '$1')
    .replace(
      /=\?([^?\s]+)\?([BbQq])\?([^?\s]*)\?=/g,
      (_word, charset: string, encoding: string, text: string) =>
        decodeEncodedWord(charset, encoding, text),
    );
}

function charsetOf(contentType: string): string {
  return /charset="?([^";\s]+)"?/i.exec(contentType)?.[1] ?? 'utf-8';
}

function decodeContent(part: Part): string {
  const encoding = (
    part.headers.get('content-transfer-encoding') ?? ''
  ).toLowerCase();
  const charset = charsetOf(part.headers.get('content-type') ?? '');
  if (encoding === 'base64') {
    return decodeBytes(Buffer.from(part.content, 'base64'), charset);
  }
  if (encoding === 'quoted-printable') {
    return decodeBytes(decodeQuotedPrintable(part.content), charset);
  }
  return part.content;
}

function splitMultipart(content: string, boundary: string): Part[] {
  const delimiter = `--${boundary}`;
  return content
    .split(delimiter)
    .slice(1)
    .filter((chunk) => !chunk.startsWith('--'))
    .map((chunk) =>
      splitPart(chunk.replace(/^\r?\n/, '').replace(/\r?\n$/, '')),
    );
}

function collectBodies(
  part: Part,
  bodies: { text: string[]; html: string[] },
): void {
  const type = (part.headers.get('content-type') ?? 'text/plain').toLowerCase();
  const boundary = /boundary="?([^";]+)"?/i.exec(
    part.headers.get('content-type') ?? '',
  )?.[1];
  if (type.startsWith('multipart/') && boundary !== undefined) {
    for (const child of splitMultipart(part.content, boundary)) {
      collectBodies(child, bodies);
    }
  } else if (type.startsWith('text/html')) {
    bodies.html.push(decodeContent(part));
  } else if (type.startsWith('text/plain')) {
    bodies.text.push(decodeContent(part));
  }
}

export function parseMessage(raw: string | Buffer): ParsedMessage {
  try {
    const root = splitPart(raw.toString('utf8'));
    const bodies = { text: [] as string[], html: [] as string[] };
    collectBodies(root, bodies);
    const chosen = bodies.text.length > 0 ? bodies.text : bodies.html;
    return {
      subject: decodeSubject(root.headers.get('subject') ?? ''),
      body: chosen.join('\n'),
    };
  } catch {
    return { subject: '', body: '' };
  }
}
