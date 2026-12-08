import type { Resource } from '../project/resource.ts';

export const tasks: Resource = {
  area: 'tasks',
  path: '/tasks',
  roleKey: 'TASK',
  entityRow: 'entity:Task',
  table: 'task',
  objectClass: 'App\\Entity\\Task',
};

export const DEADLINE_ROW = 'api:GET /tasks/deadline';

/** A body the legacy accepts; the deadline is the fixed clock's date. */
export const VALID_TASK = {
  name: 'Created',
  description: 'Made by the parity suite',
  deadline: '2024-01-15',
  project: '/projects/1',
  status: '/task_statuses/1',
  assignee: '/users/1',
  timeEstimated: 3,
  timeSpent: 2,
};
