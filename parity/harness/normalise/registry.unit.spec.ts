import { join } from 'node:path';
import { loadRules, normalise } from './registry.ts';

const fixtures = join(import.meta.dirname, 'fixtures');

describe('loadRules', () => {
  it('loads the api and e2e areas and applies their rules', async () => {
    const rules = await loadRules(join(fixtures, 'loads'));
    expect(
      normalise(
        { session_id: 's1', trace_id: 't1', other: 's1', again: 's2' },
        rules,
      ),
    ).toEqual({
      session_id: '<session:1>',
      trace_id: '<trace:1>',
      other: 's1',
      again: 's2',
    });
  });

  it('throws naming both files when two rules claim one value', async () => {
    await expect(loadRules(join(fixtures, 'conflict'))).rejects.toThrow(
      /api[\\/]alpha[\\/]normalise\.ts.*api[\\/]beta[\\/]normalise\.ts/,
    );
  });

  it('throws when a rule claims a value of the core', async () => {
    await expect(loadRules(join(fixtures, 'core-claim'))).rejects.toThrow(
      /"jwt".*core.*delta[\\/]normalise\.ts/,
    );
  });
});
