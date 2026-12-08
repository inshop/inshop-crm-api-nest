import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { DEADLINE_ROW, VALID_TASK, tasks } from './resource.ts';

defineAuth(tasks, [
  ...standardEndpoints(tasks, 1, VALID_TASK),
  {
    label: 'deadline',
    method: 'GET',
    path: '/tasks/deadline',
    row: DEADLINE_ROW,
  },
]);
