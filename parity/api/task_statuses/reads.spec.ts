import { nameReads } from '../project/named.ts';
import { defineReads } from '../project/reads.ts';
import { taskStatuses } from './resource.ts';

defineReads(
  taskStatuses,
  nameReads({
    total: 3,
    itemId: 1,
    narrow: 'prog',
    broad: 'o',
    date: '2018-06-17T09:03:09+00:00',
  }),
);
