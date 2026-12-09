import { defineWrites } from '../project/writes.ts';
import type { WriteCase } from '../project/writes.ts';
import { languages } from './resource.ts';

const body = { name: 'Created', code: 'xx' };

// No principal holds a language role, so group Demo is the only actor and the legacy refuses every write.
const cases: WriteCase[] = [
  { title: 'create', method: 'POST', body },
  { title: 'create without a name', method: 'POST', body: { code: 'xx' } },
  { title: 'update', method: 'PUT', id: 1, body },
  { title: 'update an unknown id', method: 'PUT', id: 9999, body },
  { title: 'delete', method: 'DELETE', id: 1 },
  { title: 'delete an unknown id', method: 'DELETE', id: 9999 },
];

defineWrites(languages, cases);
