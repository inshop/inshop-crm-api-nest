import { readFileSync } from 'node:fs';
import { readParitySettings } from '../harness/settings.ts';
import { goldenRows } from './goldens.ts';
import { readList } from './list.ts';
import { ROUTES_PATH, routeIds } from './routes.ts';
import { evaluate, formatReport } from './status.ts';

const LIST_PATH = 'docs/PARITY.md';

const result = evaluate({
  rows: readList(readFileSync(LIST_PATH, 'utf8')),
  routes: routeIds(readFileSync(ROUTES_PATH, 'utf8')),
  goldens: goldenRows(readParitySettings().goldenDir),
});
console.log(formatReport(result));
if (result.errors.length > 0) {
  console.error(result.errors.join('\n'));
  process.exitCode = 1;
}
