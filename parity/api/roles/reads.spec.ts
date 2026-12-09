import { defineItemReads } from '../project/reads.ts';
import { roles } from './resource.ts';

// GET /roles is a smoke row, so only the item is recorded; row 90 is in the snapshot.
defineItemReads(roles, 90);
