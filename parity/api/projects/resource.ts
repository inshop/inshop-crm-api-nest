import type { Resource } from '../project/resource.ts';

export const projects: Resource = {
  area: 'projects',
  path: '/projects',
  roleKey: 'PROJECT',
  entityRow: 'entity:Project',
  table: 'project',
  objectClass: 'App\\Entity\\Project',
};

/** A body the legacy accepts: the client, status and type exist in the snapshot. */
export const VALID_PROJECT = {
  name: 'Created',
  description: 'Made by the parity suite',
  client: '/clients/1',
  status: '/project_statuses/1',
  type: '/project_types/1',
};
