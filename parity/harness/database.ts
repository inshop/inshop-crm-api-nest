import { DataSource } from 'typeorm';
import { readParitySettings } from './settings.ts';
import { targetDatabase } from './target.ts';

let connection: Promise<DataSource> | undefined;

function connect(): Promise<DataSource> {
  const settings = readParitySettings();
  return new DataSource({
    type: 'postgres',
    host: '127.0.0.1',
    port: settings.databasePort,
    username: 'postgres',
    database: targetDatabase(settings),
  }).initialize();
}

export async function query(
  sql: string,
  params: unknown[] = [],
): Promise<unknown[]> {
  connection ??= connect().catch((error: unknown) => {
    connection = undefined;
    throw error;
  });
  const source = await connection;
  const rows: unknown = await source.query(sql, params);
  return Array.isArray(rows) ? (rows as unknown[]) : [];
}

export async function closeDatabase(): Promise<void> {
  const pending = connection;
  connection = undefined;
  if (pending !== undefined) {
    await (await pending).destroy();
  }
}
