import { defineAuth, standardEndpoints } from '../project/auth.ts';
import { labels } from './resource.ts';

defineAuth(labels, standardEndpoints(labels, 1, { name: 'Urgent' }));
