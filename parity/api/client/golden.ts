import { capture } from '../../harness/golden/capture.ts';
import { checkGolden } from '../../harness/golden/check.ts';

/** Records the response (and the extras) into the area's golden, or compares it with it. */
export async function matchesGolden(
  area: string,
  title: string,
  response: Response,
  extras?: Parameters<typeof capture>[1],
): Promise<void> {
  const record = await capture(response, extras);
  const { actual, expected } = await checkGolden(area, title, record);
  expect(actual).toBe(expected);
}
