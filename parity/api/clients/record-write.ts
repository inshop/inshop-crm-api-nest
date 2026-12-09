import { matchesGolden } from '../client/golden.ts';
import { databaseState, historyMark } from '../client/state.ts';

const TABLES = ['client'];

/** Sends the write, then records the response and the state it left. */
export async function recordWrite(
  title: string,
  sendWrite: () => Promise<Response>,
): Promise<void> {
  const mark = await historyMark();
  const response = await sendWrite();
  const database = await databaseState(TABLES, mark);
  await matchesGolden('clients', title, response, { database });
}
