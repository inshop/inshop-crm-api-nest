import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const fixture = resolve(import.meta.dirname, 'fixtures/layers');
const expectedRules = ['src-not-to-parity', 'parity-not-to-src'];

const result = spawnSync(
  resolve(root, 'node_modules/.bin/depcruise'),
  ['--config', resolve(root, '.dependency-cruiser.cjs'), 'src', 'parity'],
  { cwd: fixture, encoding: 'utf8' },
);
const output = `${result.stdout}${result.stderr}`;

const rejected =
  result.status !== 0 && expectedRules.every((rule) => output.includes(rule));
if (!rejected) {
  console.error(output);
  console.error(
    'layer rule: the forbidden imports between src/ and parity/ were not rejected',
  );
  process.exit(1);
}
console.log('layer rule rejects imports between src/ and parity/');
