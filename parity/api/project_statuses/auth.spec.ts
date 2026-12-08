import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { projectStatuses } from './resource.ts';

defineAuth(
  projectStatuses,
  standardEndpoints(projectStatuses, 1, { name: 'Created' }),
);
