// Fixture principals of the legacy API, copied from its UserFixtures and
// RoleFixtures. Login uses json_login on /login with the default paths
// "username" and "password" (config/packages/security.yaml).

interface Role {
  module: string;
  name: string;
  role: string;
}

interface Group {
  name: string;
  roles: string[];
}

export interface User {
  username: string;
  password: string;
  groups: string[];
}

const defaultActions = ['LIST', 'CREATE', 'SHOW', 'UPDATE', 'DELETE'];

const modules: Record<string, string[]> = {
  Address: defaultActions,
  Client: defaultActions,
  Contact: defaultActions,
  'Contact type': defaultActions,
  Country: defaultActions,
  Document: defaultActions,
  Label: defaultActions,
  File: ['LIST', 'CREATE', 'SHOW', 'UPDATE', 'DELETE', 'DOWNLOAD'],
  Group: defaultActions,
  History: ['LIST'],
  Module: defaultActions,
  Project: defaultActions,
  'Project status': defaultActions,
  'Project type': defaultActions,
  Role: defaultActions,
  Task: ['LIST', 'CREATE', 'SHOW', 'UPDATE', 'DELETE', 'DEADLINE'],
  'Task status': defaultActions,
  User: ['LIST', 'CREATE', 'SHOW', 'UPDATE', 'DELETE', 'DASHBOARD'],
  Other: ['SEARCH', 'CALENDAR'],
};

export const roles: Role[] = Object.entries(modules).flatMap(
  ([module, actions]) =>
    actions.map((action) => ({
      module,
      name: action.charAt(0) + action.slice(1).toLowerCase(),
      role: `ROLE_${module.replaceAll(' ', '_').toUpperCase()}_${action}`,
    })),
);

export const groups: Group[] = [
  { name: 'Demo', roles: roles.map((role) => role.role) },
];

export const users: User[] = [
  { username: 'demo', password: 'demo', groups: ['Demo'] },
];

export function userHoldingGroup(name: string): User | undefined {
  return users.find((user) => user.groups.includes(name));
}

export function userHoldingRole(role: string): User | undefined {
  return users.find((user) =>
    groups.some(
      (group) => user.groups.includes(group.name) && group.roles.includes(role),
    ),
  );
}
