import { readFileSync } from 'node:fs';
import { goldenRows } from './goldens.ts';
import { readList } from './list.ts';
import { ROUTES_PATH, routeIds } from './routes.ts';
import { evaluate } from './status.ts';

const rows = readList(readFileSync('docs/PARITY.md', 'utf8'));
const routes = routeIds(readFileSync(ROUTES_PATH, 'utf8'));
const result = evaluate({ rows, routes, goldens: goldenRows('parity/golden') });
const statusOf = (id: string) =>
  result.statuses.find((entry) => entry.id === id)?.status;

describe('the committed coverage list', () => {
  it('has no failure against the route dump and the goldens', () => {
    expect(result.errors).toEqual([]);
  });

  it('has a row for every route of the dump', () => {
    const listed = new Set(rows.map((row) => row.id));
    expect(routes.filter((id) => !listed.has(id))).toEqual([]);
  });

  it('shows the smoke rows as recorded', () => {
    expect(
      [
        'api:POST /login',
        'api:GET /roles.{_format}',
        'api:POST /frontend/remind/password',
      ].map(statusOf),
    ).toEqual(['recorded', 'recorded', 'recorded']);
  });

  it('keeps the items named in the request but absent from the legacy code absent', () => {
    expect(
      [
        'outside:elasticsearch',
        'outside:redis',
        'outside:google-calendar',
        'screen:invoices',
        'screen:templates',
        'screen:language-switch',
      ].map(statusOf),
    ).toEqual(Array<string>(6).fill('absent'));
  });
});
