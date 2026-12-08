import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { projectTypes } from './resource.ts';

defineAuth(
  projectTypes,
  standardEndpoints(projectTypes, 1, { name: 'Created' }),
);
