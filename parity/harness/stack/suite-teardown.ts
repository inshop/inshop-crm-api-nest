import { readParitySettings } from '../settings.ts';
import { down } from './down.ts';

/** Jest and Playwright globalTeardown: stops every process of the stack. */
export default async function teardown(): Promise<void> {
  await down(readParitySettings());
}
