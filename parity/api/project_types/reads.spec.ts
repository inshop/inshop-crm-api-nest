import { nameReads } from '../project/named.ts';
import { defineReads } from '../project/reads.ts';
import { projectTypes } from './resource.ts';

defineReads(
  projectTypes,
  nameReads({
    total: 3,
    itemId: 1,
    narrow: 'ext',
    broad: 'e',
    date: '2018-07-19T20:31:09+00:00',
  }),
);
