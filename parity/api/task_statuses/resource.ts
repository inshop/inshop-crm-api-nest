import type { Resource } from '../project/resource.ts';

export const taskStatuses: Resource = {
  area: 'task_statuses',
  path: '/task_statuses',
  roleKey: 'TASK_STATUS',
  entityRow: 'entity:TaskStatus',
  table: 'task_status',
  objectClass: 'App\\Entity\\TaskStatus',
};
