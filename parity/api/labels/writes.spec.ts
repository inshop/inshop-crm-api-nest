import { nameWrites } from '../project/named.ts';
import { defineWrites } from '../project/writes.ts';
import { labels } from './resource.ts';

defineWrites(labels, nameWrites(1));
