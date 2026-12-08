import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { taskStatuses } from './resource.ts';

defineAuth(
  taskStatuses,
  standardEndpoints(taskStatuses, 1, { name: 'Created' }),
);
