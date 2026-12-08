import { withoutRestrictLines } from './snapshot.ts';

describe('snapshot dump', () => {
  it('drops the random restrict and unrestrict lines and keeps the rest', () => {
    const dump = [
      '--',
      '\\restrict aB3xYz',
      'CREATE TABLE a (id int);',
      '\\unrestrict aB3xYz',
      '',
    ].join('\n');
    expect(withoutRestrictLines(dump)).toBe('--\nCREATE TABLE a (id int);\n');
  });
});
