import { nameReads } from '../project/named.ts';
import { defineReads } from '../project/reads.ts';
import { send } from '../project/requests.ts';
import { actorFor } from '../project/resource.ts';
import { labels } from './resource.ts';

// The snapshot holds no label: three are created through the API first.
const NAMES = ['Alpha', 'Beta', 'Gamma'];

defineReads(
  labels,
  nameReads({
    total: NAMES.length,
    itemId: 1,
    narrow: 'bet',
    broad: 'a',
    date: '2024-01-15T10:00:00+00:00',
    seed: async () => {
      const { authorization } = await actorFor(labels);
      for (const name of NAMES) {
        await send(authorization, 'POST', labels.path, { name });
      }
    },
  }),
);
