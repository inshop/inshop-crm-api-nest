import { nameReads } from '../project/named.ts';
import { defineReads } from '../project/reads.ts';
import { projectStatuses } from './resource.ts';

defineReads(
  projectStatuses,
  nameReads({
    total: 3,
    itemId: 1,
    narrow: 'prog',
    broad: 'o',
    date: '2018-06-17T10:27:48+00:00',
  }),
);
