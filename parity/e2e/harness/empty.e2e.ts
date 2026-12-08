import { query } from '../../harness/database.ts';
import { emptyResource } from './empty.ts';
import { expect, test } from './fixtures.ts';

async function countClients(): Promise<number> {
  const [row] = (await query('SELECT count(*)::int AS total FROM client')) as {
    total: number;
  }[];
  return row?.total ?? -1;
}

test.describe('empty state', () => {
  test('a table that holds rows counts 0 after emptyResource', async () => {
    expect(await countClients()).toBeGreaterThan(0);
    await emptyResource('client');
    expect(await countClients()).toBe(0);
  });

  test('the next test sees the snapshot rows again', async () => {
    expect(await countClients()).toBeGreaterThan(0);
  });
});
