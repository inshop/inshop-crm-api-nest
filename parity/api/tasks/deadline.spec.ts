import { query } from '../../harness/database.ts';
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
  // The recording needs only the closed state, so it is set through SQL on the snapshot; the
  // tasks it shows are created through the API, in a hook of their own.
  beforeAll(async () => {
    // Status 3 is /task_statuses/3 (Done), 1 and 2 are the open ones: the same tasks as the
    // list filter status.id[]=1&status.id[]=2&deadline[before]=2024-01-15.
    await query(
      'UPDATE task SET status_id = 3 WHERE status_id IN (1, 2) AND deadline <= $1',
      ['2024-01-15'],
    );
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
