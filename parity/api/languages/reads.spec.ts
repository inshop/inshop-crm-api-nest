import { matchesGolden } from '../project/golden.ts';
import { send } from '../project/requests.ts';
import { actorFor, collectionRow, itemRow } from '../project/resource.ts';
import { languages } from './resource.ts';

// No principal holds a language role, so group Demo is the only actor and the legacy answers 403.
describe('languages reads', () => {
  const read = async (title: string, path: string): Promise<void> => {
    const actor = await actorFor(languages);
    const response = await send(actor.authorization, 'GET', path);
    await matchesGolden(languages.area, title, response);
  };

  const collection = `[P:${collectionRow(languages, 'GET')}]`;
  it(`collection as Demo ${collection}`, () =>
    read(`collection as Demo ${collection}`, languages.path));

  const item = `[P:${itemRow(languages, 'GET')}] [P:${languages.entityRow}]`;
  it(`item as Demo ${item}`, () =>
    read(`item as Demo ${item}`, `${languages.path}/1`));
});
