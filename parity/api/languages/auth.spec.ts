import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { languages } from './resource.ts';

defineAuth(
  languages,
  standardEndpoints(languages, 1, { name: 'Created', code: 'xx' }),
);
