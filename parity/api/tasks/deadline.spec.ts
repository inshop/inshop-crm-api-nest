import { matchesGolden } from '../project/golden.ts';
import { send } from '../project/requests.ts';
import { actorFor, actorName } from '../project/resource.ts';
import { DEADLINE_ROW, tasks } from './resource.ts';

const PATH = '/tasks/deadline';
const DONE = '/task_statuses/3';
const TODO = '/task_statuses/1';
const WHO = [undefined, 'DEADLINE'] as const;

async function read(
  title: string,
  action: 'DEADLINE' | undefined,
  query = '',
): Promise<void> {
  const actor = await actorFor(tasks, action);
  const response = await send(actor.authorization, 'GET', `${PATH}${query}`);
  await matchesGolden(
    tasks.area,
    `${title} as ${actor.name} [P:${DEADLINE_ROW}]`,
    response,
  );
}

async function demo(): Promise<string> {
  return (await actorFor(tasks)).authorization;
}

/**
 * Marks every open task due on or before the clock's date Done, in one read and one batch of
 * requests: the deadline list shows only the 20 earliest of them.
 */
async function closeOpenTasks(authorization: string): Promise<void> {
  const open = await send(
    authorization,
    'GET',
    `${tasks.path}?status.id[]=1&status.id[]=2&deadline[before]=2024-01-15&itemsPerPage=100`,
  );
  const { 'hydra:member': members } = (await open.json()) as {
    'hydra:member': { id: number }[];
  };
  await Promise.all(
    members.map(({ id }) =>
      send(authorization, 'PUT', `${tasks.path}/${String(id)}`, {
        status: DONE,
      }),
    ),
  );
}

describe('deadline list of the snapshot', () => {
  for (const action of WHO) {
    it(`snapshot as ${actorName(tasks, action)} [P:${DEADLINE_ROW}]`, () =>
      read('snapshot', action));
  }
  it(`snapshot with a page and a sort [P:${DEADLINE_ROW}]`, () =>
    read(
      'snapshot with a page and a sort',
      undefined,
      '?itemsPerPage=2&page=2&order[deadline]=desc',
    ));
});

// Open tasks of the snapshot all fall due before the clock; closing them leaves room to see the
// day before, the day of and the day after it, and a task that is Done.
describe('deadline list around the fixed clock', () => {
  // Two hooks, so that each has its own time limit on a slow machine.
  beforeAll(async () => {
    await closeOpenTasks(await demo());
  });

  beforeAll(async () => {
    const authorization = await demo();
    const create = (
      name: string,
      deadline: string,
      status: string,
    ): Promise<Response> =>
      send(authorization, 'POST', tasks.path, {
        name,
        deadline,
        status,
        project: '/projects/1',
      });
    await create('Due the day before', '2024-01-14', TODO);
    await create('Due the day of', '2024-01-15', TODO);
    await create('Due the day after', '2024-01-16', TODO);
    await create('Done the day before', '2024-01-14', DONE);
  });

  for (const action of WHO) {
    it(`around the clock as ${actorName(tasks, action)} [P:${DEADLINE_ROW}]`, () =>
      read('around the clock', action));
  }
});
