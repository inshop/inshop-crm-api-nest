# Parity coverage

The coverage list is the mechanism of rule 6 of Part 1 of [ARCHITECTURE.md](../ARCHITECTURE.md). The list is `docs/PARITY.md`; its check is in `parity/coverage/`. `parity/` never imports `src/`.

## The list

`docs/PARITY.md` has one table per kind (endpoints, entities, screens, commands, environment variables, outside calls, access) and one row per item of the legacy system, each with an id in its first cell. The id forms are written at the top of the file: `api:<METHOD> <path>`, `entity:<Name>`, `screen:<screen>:<state>`, `command:<name>`, `env:<NAME>`, `outside:<name>`, `access-api:<group or role>` and `access-admin:<group or role>`. The access rows reuse the principals of `parity/harness/auth/principals.ts` for the admin too, because the admin signs in through the API's `POST /login`. The last table, `Named in the request but not in the legacy code`, has a Status column; its rows say `absent`, the only status kept by hand. Recording tasks never edit the file.

## The route dump

The endpoint rows are the routes of `parity/coverage/legacy-routes.txt`, the output of the legacy `php bin/console debug:router`. `npm run parity:routes` (`parity/coverage/dump.ts`) makes it on a copy of the legacy API, as the production kernel, and never by hand. `routes.ts` turns each route into one id per method; `ANY` stays `ANY`.

## Recording a row

A test carries a row id as `[P:<id>]` in its title. The harness writes the ids of the title into the golden's `meta.rows` (`parity/harness/golden/check.ts`). `goldens.ts` reads `meta.rows` from every `*.json` under the golden folder (`PARITY_GOLDEN_DIR`).

## The check

`npm run parity:coverage` (`parity/coverage/main.ts`) reads the list (`list.ts`), the routes and the goldens, and `status.ts` works out each row's status and prints the report:

| Status     | When                                       | State in Part 1 of ARCHITECTURE.md                          |
| ---------- | ------------------------------------------ | ----------------------------------------------------------- |
| `recorded` | A golden's `meta.rows` holds the row's id. | recorded on legacy (and holds on new while the test passes) |
| `absent`   | The row is marked `absent` in the list.    | absent                                                      |
| `pending`  | Neither of the above.                      | not covered                                                 |

It exits 1 on three failures: a route of the dump with no row, a golden that names an id with no row, and an `absent` row that has a golden. `pending` rows are not a failure until the task that completes the parity suite. The check runs in the CI job `checks`, and `parity/coverage/committed.unit.spec.ts` runs it on the committed files.
