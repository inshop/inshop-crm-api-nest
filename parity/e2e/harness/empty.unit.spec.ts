import { emptyResource } from './empty.ts';

describe('emptyResource', () => {
  it.each(['task; DROP TABLE "user"', 'Task', '"task"', '', 'a-b'])(
    'rejects the unsafe name %j before it reaches the database',
    async (name) => {
      await expect(emptyResource(name)).rejects.toThrow('Not a table name');
    },
  );
});
