import { readList } from './list.ts';

const MARKDOWN = `
# Title

Some prose with a \`not:a-row\` id and a | pipe.

| Id | Item | Area |
| -- | ---- | ---- |
| \`api:GET /a\` | a | auth |
| \`entity:User\` | User | users |

| Id | Item | Evidence | Status |
| -- | ---- | -------- | ------ |
| \`outside:redis\` | Redis | cache.yaml | absent |
| \`outside:mail\` | Mail | EmailSender | present |
| not an id | row | x | absent |
`;

describe('readList', () => {
  const rows = readList(MARKDOWN);

  it('reads every backticked id without the backticks, in order', () => {
    expect(rows.map((row) => row.id)).toEqual([
      'api:GET /a',
      'entity:User',
      'outside:redis',
      'outside:mail',
    ]);
  });

  it('marks a row absent only when its table has a Status column holding absent', () => {
    expect(rows.filter((row) => row.absent).map((row) => row.id)).toEqual([
      'outside:redis',
    ]);
  });

  it('ignores prose, header and separator rows', () => {
    expect(rows.map((row) => row.id)).not.toContain('not:a-row');
    expect(rows.map((row) => row.id)).not.toContain('Id');
  });
});
