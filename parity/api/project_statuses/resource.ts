import type { Resource } from '../project/resource.ts';

export const projectStatuses: Resource = {
  area: 'project_statuses',
  path: '/project_statuses',
  roleKey: 'PROJECT_STATUS',
  entityRow: 'entity:ProjectStatus',
  table: 'project_status',
  objectClass: 'App\\Entity\\ProjectStatus',
};
