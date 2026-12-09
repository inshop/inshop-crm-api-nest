import type { Resource } from '../project/resource.ts';

export const languages: Resource = {
  area: 'languages',
  path: '/languages',
  roleKey: 'LANGUAGE',
  entityRow: 'entity:Language',
  table: 'language',
  objectClass: 'App\\Entity\\Language',
};
