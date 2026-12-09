import type { Resource } from '../project/resource.ts';

export const users: Resource = {
  area: 'users',
  path: '/users',
  roleKey: 'USER',
  entityRow: 'entity:User',
  table: 'user',
  objectClass: 'App\\Entity\\User',
};

/** A body the legacy accepts: group 1 and language 1 exist in the snapshot. */
export const VALID_USER = {
  username: 'created@example.com',
  name: 'Created',
  email: 'created@example.com',
  plainPassword: 'Secret-123',
  language: '/languages/1',
  groups: ['/groups/1'],
};
