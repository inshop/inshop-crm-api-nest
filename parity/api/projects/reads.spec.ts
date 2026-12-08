import { dateFilters, defineReads, sortQueries } from '../project/reads.ts';
import { projects } from './resource.ts';

const CLOCK = '2024-01-15T10:00:00+00:00';

// The snapshot holds 30 projects.
defineReads(projects, {
  total: 30,
  pageSize: 10,
  itemId: 1,
  filters: [
    'id=1',
    'id[]=1&id[]=2',
    'name=Lemke',
    'status.id=1',
    'status.id[]=1&status.id[]=2',
    'type.id=2',
    'type.id[]=1&type.id[]=3',
    'client.name=Ashly',
    ...dateFilters('createdAt', CLOCK),
    ...dateFilters('updatedAt', CLOCK),
  ],
  sorts: sortQueries([
    'id',
    'name',
    'status.id',
    'type.id',
    'client.name',
    'createdAt',
    'updatedAt',
  ]),
  combined: 'status.id[]=1&status.id[]=2&name=a&order[client.name]=desc',
});
