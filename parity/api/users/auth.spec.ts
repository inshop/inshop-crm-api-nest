import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { VALID_USER, users } from './resource.ts';

defineAuth(users, standardEndpoints(users, 1, VALID_USER));
