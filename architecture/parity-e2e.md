# Parity e2e

The browser half of the parity harness: the mechanism of rules 1 to 5 of Part 1 of [ARCHITECTURE.md](../ARCHITECTURE.md) for screens. It uses the same settings, fixed clock, snapshot, logins, normaliser registry and record guard as the [parity harness](parity-harness.md), and adds the legacy admin, Playwright and the state capture. Its code is in `parity/e2e/harness/`, its recorded tests in `parity/e2e/<area>/` and its goldens in `parity/golden/e2e/<screen>/`. `parity/` never imports `src/`.

## Settings and targets

`PARITY_TARGET` picks the API and its database, `PARITY_ADMIN_TARGET` (`legacy` or `new`, default `legacy`) picks the admin the browser opens (`adminBaseUrl` in `parity/harness/target.ts`). The other admin settings are `PARITY_LEGACY_ADMIN_DIR`, `PARITY_LEGACY_NODE_BIN`, `PARITY_ADMIN_PORT`, `PARITY_NEW_ADMIN_URL` and `PARITY_SCREENSHOT_TOLERANCE` (the share of pixels a screenshot may differ, 0 to 1, default 0 and kept in this one setting). All are in `parity/harness/settings.ts` and `.env.example`.

## Start

`npm run parity:e2e` runs Playwright (`playwright.config.ts`). Its `globalSetup` (`parity/e2e/harness/global-setup.ts`) refuses a record run on another target and calls `up(settings, { admin: true })`; its `globalTeardown` is the harness's `suite-teardown.ts`. With the admin on, `stack/admin.ts` serves the legacy admin on Node 16 against the target API on the fixed clock, as written in the Start section of the parity harness. The browser takes the same fixed instant from `PARITY_CLOCK` (`clockInstant` in `stack/clock.ts`) through `page.clock.setFixedTime`, before any navigation.

## Playwright

`playwright.config.ts` has two Chromium projects, `desktop` (1440x900) and `phone` (390x844), one worker, no retries, locale `en-US`, time zone `UTC`, reduced motion and animations off. The test files are `parity/e2e/**/*.e2e.ts`; `*.unit.spec.ts` files beside them run in Jest as part of `npm run test`. Every test starts from the snapshot (an automatic fixture in `harness/fixtures.ts` restores it before and closes the database connection after) and its browser clock is fixed.

## Capture, goldens and compare

`captureState(screen, state, rowIds)` (fixture in `harness/fixtures.ts`, code in `harness/capture.ts`) stores, for the width of the running project, `parity/golden/e2e/<screen>/<state>-<width>.png` and `<state>-<width>.json`. The JSON holds `meta` (`test`, `rows`, `screen`, `state`, `width`) and the page: `origin`, `path`, `title` and `texts`, the lines of the page's visible text. `meta.rows` holds the `[P:<id>]` ids of the test title, so `npm run parity:coverage` reports those rows as recorded. The page goes through the normaliser registry first (`harness/texts.ts`), so a value that cannot be fixed is replaced the same way for both targets.

- Record: `npm run parity:e2e:record` sets `PARITY_MODE=record`. The JSON is written and Playwright updates the screenshots. `harness/guard.ts` (`assertScreenRecordAllowed`) calls the harness's `assertRecordAllowed` and also refuses unless `PARITY_ADMIN_TARGET` is `legacy`; it runs in the global setup and before every capture.
- Compare (the default): the texts must equal the golden byte for byte; the screenshot goes through Playwright's `toHaveScreenshot` with `PARITY_SCREENSHOT_TOLERANCE`. A text a registry rule rewrote is also masked in the screenshot, so a replaced value is replaced in both.
- A difference between two record passes is solved at its cause: a rule in the area's `normalise.ts`, or a wait for the page to settle. Never a higher tolerance, timeout or retry count.

## Logins and empty states

`harness/login.ts` signs in through the admin's own sign-in form with the harness's credentials: `signIn`, `signInAsGroup` (`credentialsForGroup`), `signInAsRole` (`credentialsForRole`) and `signOut` (the power button of the app bar). A group or role no fixture user holds gets a user through SQL on the snapshot; the grant is cached by the harness for the process, so such a login is only safe in the test that is the first after a restore. `harness/empty.ts` (`emptyResource(table)`) empties a table through the harness's `query`, so it works the same for both targets; the snapshot restore before the next test undoes it.

## Add a screen area

1. Write `parity/e2e/<area>/<name>.e2e.ts`. Import `test` and `expect` from `../harness/fixtures.ts`. Title each test with the rows of `docs/PARITY.md` it records, `[P:<id>]`, and call `captureState('<screen>', '<state>', rowIds(test.info().title))` once per state.
2. If a text or value of the area differs between runs, add `parity/e2e/<area>/normalise.ts` (a default-exported `Rule[]`, with `claim` `texts`, `title`, `path` or `origin` and a `match`) and `parity/e2e/<area>/normalise.unit.spec.ts` beside it. The file claims keys no other file or the core claims; the registry throws when two do.
3. Record with `PARITY_TARGET=legacy PARITY_ADMIN_TARGET=legacy npm run parity:e2e:record` twice (the second pass must leave the tree unchanged), then run `npm run parity:e2e` twice and commit the goldens.
