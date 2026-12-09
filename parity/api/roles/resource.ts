import type { Resource } from '../project/resource.ts';

export const roles: Resource = {
  area: 'roles',
  path: '/roles',
  roleKey: 'ROLE',
  entityRow: 'entity:Role',
  table: 'role',
  objectClass: 'App\\Entity\\Role',
};
