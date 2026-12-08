# Architecture

This repository holds the new inshop CRM API, a NestJS service in strict TypeScript with TypeORM and PostgreSQL, and the parity suite that records the legacy system and proves the new API against it.

- Part 1 is the core: the concepts, the states, the flow and the rules, one per mechanism.
- Part 2 maps the code by folder.
- Part 3 indexes the processes, one file each under `architecture/`.
- Part 4 lists the decisions with their dates and reasons.

## Part 1: The core

### Concepts

| Concept          | Meaning                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| legacy target    | The legacy API and admin, pinned in `.swarmloop/legacy.lock` and read-only, run from `/opt/legacy` in the image.       |
| new target       | The API of this repository, built from `src/`.                                                                         |
| golden file      | The normalised answer of the legacy target to one request or screen, stored under `parity/`.                           |
| normaliser       | The one place that makes a value that cannot be fixed (ids, timestamps, tokens) comparable, the same for both targets. |
| stub             | The one replacement of an outside service; it answers both targets and records what each asked for.                    |
| fixture snapshot | The database state every test starts from, restored before each test.                                                  |
| coverage list    | `docs/PARITY.md`: one row per behavior people rely on, each with an id that tests carry.                               |

### States

The coverage check prints `not covered` as `pending` and `recorded on legacy` as `recorded`, and computes the status of each row of the coverage list:

| Status             | Meaning                                                                               |
| ------------------ | ------------------------------------------------------------------------------------- |
| not covered        | No test carries the row's id.                                                         |
| recorded on legacy | A test with the id has a golden file written by the legacy target.                    |
| holds on new       | The same test passes against the new target with the golden unchanged.                |
| named difference   | The new target differs on purpose, and the requirements name the change.              |
| absent             | The request names it, but the legacy code does not have it; kept by hand in the list. |

### Flow

fixture snapshot -> target under a fixed clock -> request or screen -> normaliser -> compare with golden

### Rules

1. The parity suite reaches a target only through HTTP, the browser and SQL on the database: reads, and setup of state on the restored snapshot that no golden records. A setting chooses the target (legacy or new).
2. Golden files are written only by running against the legacy target. They are never edited by hand or to make the new code pass.
3. One normaliser handles every value that cannot be fixed, the same way for both targets: a core plus a registry that loads each recording area's `normalise.ts`.
4. Each outside service is replaced by one stub that answers both targets and records what each asked for.
5. Runs are steady: one fixed clock for every process, fixed seeds, and the fixture snapshot restored before each test.
6. `docs/PARITY.md` is the coverage list. Each row has an id, tests carry the ids, and the coverage check computes each row's status.
7. The layer rule: `src/` never imports `parity/`, and `parity/` never imports `src/`. `npm run deps` enforces it and proves, on a fixture, that it rejects both imports.

## Part 2: Map of the code

| Folder            | Job                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `src/`            | The new API. `app.module.ts` is the one root module; `config/` holds the settings and their defaults. |
| `parity/`         | The parity suite: recordings, stubs, the normaliser, golden files.                                    |
| `docs/`           | Documents; `docs/PARITY.md` is the coverage list.                                                     |
| `.swarmloop/`     | The environment image (`Dockerfile`) and the legacy repository pins (`legacy.lock`).                  |
| `scripts/checks/` | The check scripts that are not an existing tool: structure, layers and smoke, with fixtures.          |
| `.github/`        | The CI workflow, which runs the checks of `.swarmloop.json` in the image.                             |

## Part 3: Processes

- [Parity harness](architecture/parity-harness.md): how the legacy API starts on a fixed clock, how goldens are recorded, normalised and compared.
- [Parity e2e](architecture/parity-e2e.md): how the legacy admin is served, how a screen state is captured, recorded and compared at two widths, and how a screen area adds its tests.
- [Parity coverage](architecture/parity-coverage.md): how the coverage list is made, how a test records a row, and how the check works out each status and fails.

## Part 4: Decisions

1. 2026-12-07: The environment pins the legacy API and admin in `.swarmloop/legacy.lock`, so every run records the same legacy system.
2. 2026-12-07: The legacy repositories are read-only, including the environment's copy under `/opt/legacy`, so a recording never changes what it records.
3. 2026-12-07: The legacy API installs its committed Symfony 6.1.3 lock with Composer 2.4.1, the release of its production build period, so the install is the one that was shipped.
4. 2026-12-07: The legacy admin builds on Node 16, the version it was built for.
5. 2026-12-08: The new API is NestJS, strict TypeScript, TypeORM and PostgreSQL, as the requirements name.
6. 2026-12-08: `package.json` and `package-lock.json` are made only by npm and committed together, because the environment's setup runs `npm ci` whenever a `package.json` exists.
7. 2026-12-08: This base replaces task nest-base, whose branch could not get past environment setup.
8. 2026-12-08: The project is ESM (`"type": "module"`) because the installed Nest packages are ES modules only; Jest runs in ESM mode for the same reason.
9. 2026-12-08: A folder with only subfolders is exempt from the minimum of 3 files, and `parity/api`, `parity/e2e`, `parity/scenarios` and `parity/golden` are test and fixture folders the structure check skips, because a grouping folder is not a split of files and recorded tests and goldens are data. The parity suite's settings live in `parity/harness/settings.ts`, because `parity/` never imports `src/`.
10. 2026-12-08: `@playwright/test` is pinned to the environment image's Playwright version, 1.65.2, so the Chromium the image installs is the one the tests drive.
11. 2026-12-08: A recorded test sets up state that its golden does not record through SQL on the restored snapshot, not through a burst of legacy writes in a hook, because such a burst outruns Jest's hook limit on a loaded machine and leaves requests running into the next file's database, against rule 5. Writes a golden records stay API requests.
