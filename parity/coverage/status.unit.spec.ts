import { evaluate, formatReport } from './status.ts';

const rows = [
  { id: 'api:GET /a', absent: false },
  { id: 'api:GET /b', absent: false },
  { id: 'outside:redis', absent: true },
];

describe('evaluate', () => {
  it('works out recorded, absent and pending, with no error for pending rows', () => {
    const result = evaluate({
      rows,
      routes: ['api:GET /a', 'api:GET /b'],
      goldens: new Map([['api:GET /a', ['parity/golden/a.json']]]),
    });
    expect(result.statuses).toEqual([
      { id: 'api:GET /a', status: 'recorded' },
      { id: 'api:GET /b', status: 'pending' },
      { id: 'outside:redis', status: 'absent' },
    ]);
    expect(result.errors).toEqual([]);
  });

  it('fails on a dump route with no row', () => {
    const { errors } = evaluate({
      rows,
      routes: ['api:GET /a', 'api:GET /missing'],
      goldens: new Map(),
    });
    expect(errors).toEqual([expect.stringContaining('api:GET /missing')]);
  });

  it('fails on a golden id with no row, naming the golden', () => {
    const { errors } = evaluate({
      rows,
      routes: [],
      goldens: new Map([['api:GET /unknown', ['parity/golden/x.json']]]),
    });
    expect(errors).toEqual([expect.stringContaining('parity/golden/x.json')]);
    expect(errors[0]).toContain('api:GET /unknown');
  });

  it('fails on an absent row that has a golden', () => {
    const { errors } = evaluate({
      rows,
      routes: [],
      goldens: new Map([['outside:redis', ['parity/golden/r.json']]]),
    });
    expect(errors).toEqual([expect.stringContaining('outside:redis')]);
  });
});

describe('formatReport', () => {
  it('prints one line per row and the count per status', () => {
    const report = formatReport(
      evaluate({
        rows,
        routes: [],
        goldens: new Map([['api:GET /a', ['g.json']]]),
      }),
    );
    expect(report).toContain('recorded api:GET /a');
    expect(report).toContain('pending  api:GET /b');
    expect(report).toContain('recorded 1, absent 1, pending 1 of 3 rows');
  });
});
