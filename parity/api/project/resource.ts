import { loginAsGroup, loginAsRole } from '../../harness/auth/login.ts';
import { bearer } from './tokens.ts';

export type Action =
  'LIST' | 'CREATE' | 'SHOW' | 'UPDATE' | 'DELETE' | 'DEADLINE';

/** What an area's tests need to know about the legacy resource they record. */
export interface Resource {
  /** The area folder of the tests and goldens, e.g. `labels`. */
  area: string;
  /** The collection path, e.g. `/labels`. */
  path: string;
  /** The middle of the role names, e.g. `PROJECT_STATUS` in `ROLE_PROJECT_STATUS_LIST`. */
  roleKey: string;
  /** The coverage row of the entity, e.g. `entity:Label`. */
  entityRow: string;
  /** The table the writes change. */
  table: string;
  /** The class the legacy logger writes into `history`, e.g. `App\Entity\Label`. */
  objectClass: string;
}

export interface Actor {
  name: string;
  authorization: string;
}

/** The name of the principal in a test title: group Demo, or the one role that grants the action. */
export function actorName(resource: Resource, action?: Action): string {
  return action === undefined ? 'Demo' : `ROLE_${resource.roleKey}_${action}`;
}

export async function actorFor(
  resource: Resource,
  action?: Action,
): Promise<Actor> {
  const name = actorName(resource, action);
  const { token } =
    action === undefined ? await loginAsGroup(name) : await loginAsRole(name);
  return { name, authorization: bearer(token) };
}

export function collectionRow(
  resource: Resource,
  method: 'GET' | 'POST',
): string {
  return `api:${method} ${resource.path}.{_format}`;
}

export function itemRow(
  resource: Resource,
  method: 'GET' | 'PUT' | 'DELETE',
): string {
  return `api:${method} ${resource.path}/{id}.{_format}`;
}
