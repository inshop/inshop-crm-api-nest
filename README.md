# inshop-crm-api-nest

The new NestJS API for inshop CRM (strict TypeScript, TypeORM, PostgreSQL), plus the parity suite that records the legacy system and proves the new API against it. The parity suite lives under `parity/` (see [architecture/parity-harness.md](architecture/parity-harness.md)).

Read [ARCHITECTURE.md](ARCHITECTURE.md) for the design and [AGENTS.md](AGENTS.md) for the rules every change follows.

## Setup

1. Use Node 22 and a PostgreSQL server, or the image built from `.swarmloop/Dockerfile` (`docker build -f .swarmloop/Dockerfile .swarmloop`), which holds both.
2. Install the dependencies: `npm ci`.
3. Copy `.env.example` to `.env` and fill in the settings. Every setting has a default, kept in `src/config/settings.ts`.

## Run

```sh
npm run build
node --env-file=.env dist/main.js
```

Or export the variables and run `npm start`. The app answers on `PORT` (default 3000); it has no route yet, so every path answers Nest's 404.

## Checks

Each check is its own command, listed in `.swarmloop.json` in this order and run by the CI job `checks` (`.github/workflows/ci.yml`):

| Command                   | What it checks                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run format`          | Prettier: every file is formatted.                                                                                                                                 |
| `npm run lint`            | ESLint with the typescript-eslint strict type-checked preset.                                                                                                      |
| `npm run typecheck`       | `tsc` in strict mode.                                                                                                                                              |
| `npm run test`            | Jest unit tests, in random order.                                                                                                                                  |
| `npm run size`            | A product file has at most 400 counted lines; a function has complexity 20.                                                                                        |
| `npm run structure`       | Folder shape: file counts, no repeated folder name, no grab-bag folders.                                                                                           |
| `npm run deps`            | No import cycles; `src/` and `parity/` never import each other.                                                                                                    |
| `npm run knip`            | No unused files, exports or dependencies.                                                                                                                          |
| `npm run build`           | `nest build` compiles the app to `dist/`.                                                                                                                          |
| `npm run smoke`           | Builds the app with `npm run build`, starts `dist/main.js` with a temporary PostgreSQL and checks it answers.                                                      |
| `npm run parity:api`      | Runs the recorded parity tests in compare mode against the legacy API; job `parity-api` runs it in two Jest shards, each running its files twice.                  |
| `npm run parity:e2e`      | Runs the recorded browser tests in compare mode against the legacy admin at two widths; job `parity-e2e` runs it twice and uploads the diff images on a failure.   |
| `npm run parity:coverage` | Works out the status of each row of `docs/PARITY.md` from the goldens; fails on a dump route with no row, a golden id with no row, or an absent row with a golden. |

## Parity commands

The parity suite runs against the legacy API from `/opt/legacy/api` and the legacy admin from `/opt/legacy/admin`. The CI job `parity-api` runs `npm run parity:api` in two Jest shards, each running its files twice, and the job `parity-e2e` runs `npm run parity:e2e` twice (see [architecture/parity-e2e.md](architecture/parity-e2e.md)).

| Command                     | What it does                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm run parity:up`         | Starts PostgreSQL with the snapshot, the stubs, the legacy API and the legacy admin on the fixed clock. |
| `npm run parity:down`       | Stops every process of the stack.                                                                       |
| `npm run parity:snapshot`   | Remakes `parity/fixtures/legacy.sql`.                                                                   |
| `npm run parity:routes`     | Remakes `parity/coverage/legacy-routes.txt` from the legacy `debug:router`.                             |
| `npm run parity:record`     | Records the goldens from the legacy target; refuses any other target.                                   |
| `npm run parity:api`        | Runs the recorded tests in compare mode.                                                                |
| `npm run parity:e2e`        | Runs the recorded browser tests in compare mode.                                                        |
| `npm run parity:e2e:record` | Records the screen goldens from the legacy targets; refuses any other target.                           |
