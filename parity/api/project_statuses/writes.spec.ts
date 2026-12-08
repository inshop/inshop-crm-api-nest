import { nameWrites } from '../project/named.ts';
import { defineWrites } from '../project/writes.ts';
import { projectStatuses } from './resource.ts';

// The snapshot holds three rows, so the first create gets id 4; row 1 is used by other tables.
defineWrites(projectStatuses, nameWrites(4, 1));
