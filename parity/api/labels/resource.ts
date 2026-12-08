import type { Resource } from '../project/resource.ts';

export const labels: Resource = {
  area: 'labels',
  path: '/labels',
  roleKey: 'LABEL',
  entityRow: 'entity:Label',
  table: 'label',
  objectClass: 'App\\Entity\\Label',
};
