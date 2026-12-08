import { loadRules, normalise } from '../../harness/normalise/registry.ts';

describe('login normalise rules', () => {
  const page = (origin: string): { [key: string]: string } => ({
    origin,
    path: '/dashboard',
  });

  it('gives the legacy and the new admin origin the same placeholder', async () => {
    const rules = await loadRules();
    expect(normalise(page('http://127.0.0.1:8089'), rules)).toEqual(
      normalise(page('http://127.0.0.1:3001'), rules),
    );
    expect(normalise(page('http://127.0.0.1:8089'), rules)).toMatchObject({
      origin: '<admin_origin:1>',
    });
  });

  it('leaves a path untouched', async () => {
    const rules = await loadRules();
    expect(normalise(page('http://127.0.0.1:8089'), rules)).toMatchObject({
      path: '/dashboard',
    });
  });
});
