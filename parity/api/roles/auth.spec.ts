import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { collectionRow } from '../project/resource.ts';
import { roles } from './resource.ts';

const body = {
  name: 'Created',
  role: 'ROLE_PARITY_AUTH',
  module: '/modules/19',
};

// GET /roles is a smoke row, so its auth failures are not recorded here.
defineAuth(
  roles,
  standardEndpoints(roles, 90, body).filter(
    (endpoint) => endpoint.row !== collectionRow(roles, 'GET'),
  ),
);
