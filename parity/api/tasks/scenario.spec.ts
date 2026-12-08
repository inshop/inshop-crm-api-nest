import { labels } from '../labels/resource.ts';
import {
  databaseAfter,
  historyMark,
  matchesGolden,
} from '../project/golden.ts';
import { send } from '../project/requests.ts';
import { actorFor, collectionRow } from '../project/resource.ts';
import type { Resource } from '../project/resource.ts';
import { projects } from '../projects/resource.ts';
import { projectStatuses } from '../project_statuses/resource.ts';
import { projectTypes } from '../project_types/resource.ts';
import { taskStatuses } from '../task_statuses/resource.ts';
import type { Json } from '../../harness/normalise/core.ts';
import { DEADLINE_ROW, tasks } from './resource.ts';

// One flow on one snapshot, as group Demo: dictionaries, a project that uses them, a label and two
// tasks of that project (one due before the fixed clock, one after it), then reads that combine them.
const flow = [
  projectStatuses,
  projectTypes,
  projects,
  taskStatuses,
  labels,
  tasks,
];
const tag = (row: string): string => `[P:${row}]`;
const TITLES = {
  create: `create the flow ${flow.map((resource) => tag(collectionRow(resource, 'POST'))).join(' ')}`,
  tasks: `tasks of the new project, filtered, searched, sorted and paged ${tag(collectionRow(tasks, 'GET'))}`,
  projects: `projects with the new status and type, searched, sorted and paged ${tag(collectionRow(projects, 'GET'))}`,
  deadline: `deadline list after the flow ${tag(DEADLINE_ROW)}`,
};
/** The IRIs the flow created, by name. */
const iris: Record<string, string> = {};

/** The history mark taken before the flow's first write. */
let mark = 0;

const idOf = (iri: string | undefined): string => iri?.split('/').pop() ?? '';

const task = (deadline: string): object => ({
  name: `Scenario task ${deadline}`,
  deadline,
  project: iris.project,
  status: iris.taskStatus,
  labels: [iris.label],
});

async function create(resource: Resource, body: object): Promise<Response> {
  const { authorization } = await actorFor(tasks);
  return send(authorization, 'POST', resource.path, body);
}

async function createdIri(resource: Resource, body: object): Promise<string> {
  const created = (await (await create(resource, body)).json()) as {
    '@id': string;
  };
  return created['@id'];
}

async function read(path: string, query: string): Promise<Response> {
  const { authorization } = await actorFor(tasks);
  return send(authorization, 'GET', `${path}?${query}`);
}

describe('scenario across projects, tasks, their statuses and types, and labels', () => {
  // The flow is built in two hooks and a test, so that each has its own time limit on a slow machine.
  beforeAll(async () => {
    await actorFor(tasks); // log in once, before the first write
    mark = await historyMark();
    iris.projectStatus = await createdIri(projectStatuses, {
      name: 'Scenario status',
    });
    iris.projectType = await createdIri(projectTypes, {
      name: 'Scenario type',
    });
    iris.project = await createdIri(projects, {
      name: 'Scenario project',
      client: '/clients/1',
      status: iris.projectStatus,
      type: iris.projectType,
    });
  });

  beforeAll(async () => {
    iris.taskStatus = await createdIri(taskStatuses, {
      name: 'Scenario task status',
    });
    iris.label = await createdIri(labels, { name: 'Scenario label' });
    await create(tasks, task('2024-01-14'));
  });

  it(TITLES.create, async () => {
    const last = await create(tasks, task('2024-01-16'));
    const states = await Promise.all(
      flow.map(
        async ({ table, objectClass }) =>
          [table, await databaseAfter(table, objectClass, mark)] as const,
      ),
    );
    const database: Record<string, Json> = Object.fromEntries(states);
    await matchesGolden(tasks.area, TITLES.create, last, { database });
  });

  it(TITLES.tasks, async () => {
    const response = await read(
      tasks.path,
      `project.name=Scenario&status.id=${idOf(iris.taskStatus)}&name=task&deadline[after]=2024-01-10&order[deadline]=desc&itemsPerPage=1&page=2`,
    );
    await matchesGolden(tasks.area, TITLES.tasks, response);
  });

  it(TITLES.projects, async () => {
    const response = await read(
      projects.path,
      `name=Scenario&status.id=${idOf(iris.projectStatus)}&type.id=${idOf(iris.projectType)}&order[name]=asc&itemsPerPage=1&page=1`,
    );
    await matchesGolden(tasks.area, TITLES.projects, response);
  });

  it(TITLES.deadline, async () => {
    const response = await read('/tasks/deadline', 'itemsPerPage=5');
    await matchesGolden(tasks.area, TITLES.deadline, response);
  });
});
