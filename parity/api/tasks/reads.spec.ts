import { dateFilters, defineReads, sortQueries } from '../project/reads.ts';
import { tasks } from './resource.ts';

const CLOCK = '2024-01-15T10:00:00+00:00';

// The snapshot holds 90 tasks.
defineReads(tasks, {
  total: 90,
  pageSize: 10,
  itemId: 1,
  filters: [
    'id=1',
    'id[]=1&id[]=2',
    'name=Schaden',
    'status.id=1',
    'status.id[]=1&status.id[]=2',
    'project.name=Lemke',
    'project.client.name=Ashly',
    'assignee.name=Roxanne',
    ...dateFilters('deadline', '2024-01-15'),
    ...dateFilters('createdAt', CLOCK),
    ...dateFilters('updatedAt', CLOCK),
  ],
  sorts: sortQueries([
    'id',
    'status.id',
    'project.name',
    'project.client.name',
    'assignee.name',
    'name',
    'timeEstimated',
    'timeSpent',
    'deadline',
    'createdAt',
    'updatedAt',
  ]),
  combined:
    'status.id[]=1&status.id[]=2&deadline[after]=2024-01-01&name=a&order[deadline]=desc',
});
