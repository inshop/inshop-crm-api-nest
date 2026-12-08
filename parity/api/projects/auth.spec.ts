import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { VALID_PROJECT, projects } from './resource.ts';

defineAuth(projects, standardEndpoints(projects, 1, VALID_PROJECT));
