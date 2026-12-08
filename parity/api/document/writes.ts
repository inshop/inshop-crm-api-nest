import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { query } from '../../harness/database.ts';
import type { Json } from '../../harness/normalise/core.ts';
import { asDemoGroup, asUser, matchesGolden } from './golden.ts';
import type { LoginAs } from './golden.ts';
import { historyRowsAfter, lastHistoryId } from './history.ts';

const SAMPLES = join(import.meta.dirname, '../../fixtures/files');
const JSON_HEADERS = { 'content-type': 'application/json' };

/** The ids a write may touch: the rows created after it started and the ones it names. */
export interface Target {
  document?: number;
  file?: number;
}

async function maxId(table: 'document' | 'file'): Promise<number> {
  const [row] = (await query(
    `SELECT COALESCE(MAX(id), 0) AS id FROM ${table}`,
  )) as { id: number }[];
  return row?.id ?? 0;
}

async function touchedRows(
  before: { document: number; file: number },
  target: Target,
): Promise<{ [table: string]: Json }> {
  const document = target.document ?? 0;
  const file = target.file ?? 0;
  return {
    document: (await query(
      `SELECT id, client_id, name, created_at::text AS created_at, updated_at::text AS updated_at,
              created_by, updated_by, is_active
       FROM document WHERE id > $1 OR id = $2 ORDER BY id`,
      [before.document, document],
    )) as Json,
    document_file: (await query(
      `SELECT document_id, file_id FROM document_file
       WHERE document_id > $1 OR document_id = $2 OR file_id > $3 OR file_id = $4
       ORDER BY document_id, file_id`,
      [before.document, document, before.file, file],
    )) as Json,
    file: (await query(
      `SELECT id, content_url, size, mime_type, original_name, created_at::text AS created_at,
              updated_at::text AS updated_at, created_by, updated_by, is_active
       FROM file WHERE id > $1 OR id = $2 ORDER BY id`,
      [before.file, file],
    )) as Json,
  };
}

/** Logs in first, so the history rows of the login are not part of the write. Runs a write, then records its response and the rows it touched, with the history rows it logged. Returns a copy of the response. */
export async function recordWrite(
  area: string,
  title: string,
  write: () => Promise<Response>,
  target: Target = {},
): Promise<Response> {
  await asDemoGroup();
  const before = {
    history: await lastHistoryId(),
    document: await maxId('document'),
    file: await maxId('file'),
  };
  const response = await write();
  const copy = response.clone();
  const database = {
    ...(await touchedRows(before, target)),
    history: await historyRowsAfter(before.history),
  };
  await matchesGolden(area, title, response, { database });
  return copy;
}

/** A JSON write (POST, PUT or DELETE) of the logged-in user. */
export function sendJson(
  method: 'POST' | 'PUT' | 'DELETE',
  path: string,
  body?: unknown,
  login: LoginAs = asDemoGroup,
): Promise<Response> {
  return asUser(login, path, {
    method,
    headers: JSON_HEADERS,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

/** A multipart upload of a sample file to CreateFileAction, which reads the part named `file`. */
export async function uploadSample(
  name: string,
  type: string,
  login: LoginAs = asDemoGroup,
): Promise<Response> {
  const bytes = await readFile(join(SAMPLES, name));
  const form = new FormData();
  form.append('file', new Blob([bytes], { type }), name);
  return uploadForm(form, login);
}

/** A multipart upload with the given form. */
export function uploadForm(
  form: FormData,
  login: LoginAs = asDemoGroup,
): Promise<Response> {
  return asUser(login, '/files', { method: 'POST', body: form });
}
