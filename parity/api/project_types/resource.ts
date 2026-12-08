import type { Resource } from '../project/resource.ts';

export const projectTypes: Resource = {
  area: 'project_types',
  path: '/project_types',
  roleKey: 'PROJECT_TYPE',
  entityRow: 'entity:ProjectType',
  table: 'project_type',
  objectClass: 'App\\Entity\\ProjectType',
};
