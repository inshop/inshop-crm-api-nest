# Parity harness

The parity harness records what the legacy API does and compares it with what the new API does. It is the mechanism of rules 1 to 5 of Part 1 of [ARCHITECTURE.md](../ARCHITECTURE.md). Its code is in `parity/harness/`, its recorded tests in `parity/api/<area>/` and its goldens in `parity/golden/api/<area>/`. `parity/` never imports `src/`.

## Settings and target

Every setting and its default is in `parity/harness/settings.ts` and listed in `.env.example`. `PARITY_TARGET` (`legacy` or `new`, default `legacy`) picks the base URL and the database the tests use (`parity/harness/target.ts`); `new` is this repository's API. `PARITY_MODE` is `compare` (default) or `record`. `PARITY_PHP_WORKERS` (a whole number of at least 1, default one per CPU, `os.availableParallelism()`) is the size of the legacy php-fpm pool. `PARITY_ADMIN_TARGET` (`legacy` or `new`, default `legacy`) picks the admin URL the browser tests open (`adminBaseUrl` in `target.ts`); `PARITY_LEGACY_ADMIN_DIR`, `PARITY_LEGACY_NODE_BIN`, `PARITY_ADMIN_PORT`, `PARITY_NEW_ADMIN_URL` and `PARITY_SCREENSHOT_TOLERANCE` are the admin and browser settings, used by [parity e2e](parity-e2e.md).

## Start

`npm run parity:up` (`stack/up.ts`) starts PostgreSQL and restores the snapshot, starts the stubs, and for the legacy target php-fpm8.1 and nginx serving `/opt/legacy/api/public` (copied under `PARITY_RUN_DIR`, so `/opt/legacy` is never written). The legacy `.env` values plus the test settings (`DATABASE_URL`, the test JWT keypair in `parity/fixtures/jwt/`, `MAILER_DSN` on the mail stub) are built in `stack/legacy.ts`. With the admin on (`npm run parity:up` and the e2e setup; `parity:api` leaves it off), `stack/admin.ts` copies `/opt/legacy/admin` into `PARITY_RUN_DIR/legacy-admin`, builds it with the legacy Node (`PARITY_LEGACY_NODE_BIN`, Node 16: the Nuxt 2 webpack 4 build fails on newer Node) and serves it with `nuxt start` on `PARITY_ADMIN_PORT`, with `NUXT_ENV_API_PROXY_URL` set to the target API. Nuxt inlines the `NUXT_ENV_*` values at build, so the build is kept in the copy with a stamp of those values and made again when they change. `npm run parity:down` stops every process by its pid file.

php-fpm runs a static pool of `PARITY_PHP_WORKERS` workers (`writePhpFpmConfig`). The access matrix is one file that takes most of a pass (about 500 s of about 595 s in a measured pass of 35 files), and it sends its reads, POSTs and PUTs all at once, which a fixed pool of 2 serves two at a time; the pool follows the machine's CPUs instead, and no recorded request changes.

Once nginx listens, `startLegacy` makes one refused `POST /login` (wrong password, so it writes nothing), so the legacy builds its prod cache, firewall and database connection before the first test, not inside a test's timeout. (`bin/console cache:warmup` is not used: on the frozen clock it never returns.)

The stack differs from the legacy's own setup in two places, both in `stack/legacy.ts`:

- `APP_ENV=prod` and `APP_DEBUG=0`. `Dockerfile.php-fpm` builds on `FROM inshopgroup/docker-inshop-crm-api-php-fpm-prod:php8.1` and `Dockerfile.nginx` on `FROM inshopgroup/docker-inshop-crm-api-nginx-prod:latest`, so the legacy is served as production; its `.env` says `APP_ENV=dev`, whose profiler calls `uniqid()` and never returns on the frozen clock (every request hangs).
- The legacy code is copied (`ADD ./ /var/www` in `Dockerfile.php-fpm`) into `PARITY_RUN_DIR/legacy-app`, and its JWT keys are the test keypair.

Every process (PostgreSQL, php-fpm, nginx, the admin build and server, every `php bin/console` call, the stubs) is started through `stack/processes.ts`, which adds the environment of `stack/clock.ts`: libfaketime freezes wall time at `PARITY_CLOCK`, so all of them run on the same fixed instant.

The suite hooks are in `parity/jest.config.json`: `suite-setup.ts` (refuse a record run on another target, then `up`), `suite-teardown.ts` (`down`) and `file-setup.ts` (before each test file: restore the snapshot and clear the mail inbox; after it: close the database connection).

## CI

Job `parity-api` is a matrix of 2 shards on Jest's `--shard` (`--shard=<n>/2`). Each shard builds the image, starts its own legacy stack in its own container and runs its share of the files twice in compare mode, so every file passes two compare passes in a row (rule 5 of Part 1 of ARCHITECTURE.md). The matrix keeps the job id `parity-api`. The job names no test file or folder: Jest assigns every spec file matched by `testMatch` (`parity/api/**/*.spec.ts`) to a shard by itself, so a new recording needs no edit to `.github/workflows/ci.yml`. `slowTestThreshold` is 0 in `parity/jest.config.json`, so Jest's reporter prints `PASS <file> (<n> s)` for every file in each shard's job log and a slow run shows where the time goes. Job `checks` runs `parity:api` once, unsharded.

## Snapshot

`parity/fixtures/legacy.sql` is the state every test file starts from. Remake it with `npm run parity:snapshot`: it runs the steps of the legacy `setup.sh` (schema, migrations, doctrine fixtures load) on the fixed clock, with the Faker seeds set in `parity/fixtures/seed.php`, then `pg_dump`, and removes the random `\restrict` lines so the dump is the same each time.

A recorded test sets up state that its golden does not record through `query()` in `parity/harness/database.ts`, on the selected target's database, the same way for both targets (the closed tasks of `parity/api/tasks/deadline.spec.ts` are an example). Writes a golden records (history, table rows, responses) stay API requests.

## Record and the guard

`npm run parity:record` runs the suite with `PARITY_MODE=record`. `golden/guard.ts` (`assertRecordAllowed`) throws unless the target is legacy, and runs before any golden is written. A golden is never edited by hand.

## Normalise

`normalise/core.ts` replaces the values every area shares (JWTs, refresh tokens) with numbered placeholders such as `<jwt:1>`. It also replaces every stored password hash it finds in a body or a database row with the single placeholder `<password_hash>` (no number): it matches the hash's own format (bcrypt `$2y$`/`$2b$`, argon2i, argon2id, as the legacy's Symfony `auto` hasher writes them), never a column name, and the core claims `password_hash`. `normalise/registry.ts` loads every `parity/api/*/normalise.ts` and `parity/e2e/*/normalise.ts`; each default-exports a `Rule[]` (`{ claim, placeholder, match? }`, where `claim` is the one key it rewrites). To add rules, an area creates `parity/api/<area>/normalise.ts` beside its tests and touches no other file. Two rules that claim the same key (the core included) make the registry throw, naming both files. Rules apply the same way to both targets.

## Compare

`golden/check.ts` (`checkGolden`) normalises the captured record (`golden/capture.ts`: status, kept headers, JSON body, optional database rows and mail) and formats it with sorted keys and 2-space JSON. In compare mode it returns that text and the golden's text; the test asserts they are equal byte for byte. A missing golden throws with its path.

## Row ids

A test names the coverage-list rows it records in its title as `[P:<id>]`; record mode writes them into the golden's `meta.rows`. An endpoint id is `api:<METHOD> <path as php bin/console debug:router prints it>`, for example `api:GET /roles.{_format}`. The golden file name is the title without its tags, as a slug.

## Logins

`auth/login.ts` has `loginAsUser`, `loginAsGroup` and `loginAsRole`, each a `POST /login` (json_login) that returns the JWT and the gesdinet refresh token, cached per test file. `auth/principals.ts` lists the fixture user (`demo`/`demo`), the group `Demo` and every role of `RoleFixtures`. For a group or role no fixture user holds, `auth/grant.ts` creates a user through SQL on the snapshot. `auth/single-role.ts` `loginAsOnlyRole` makes a group that holds only the given role and an active user in it, through SQL on the restored snapshot the same way for both targets (password hash copied from the fixture user), logs it in through `POST /login` and caches the login per test file. `parity/api/smoke/logins.spec.ts` proves each principal gets a token on the legacy API.

## Stubs

Every outside service gets one stub under `parity/stubs/<service>/` that records into `PARITY_RUN_DIR`. The legacy code was searched (`composer.json`, `config/packages/*.yaml`, `src/`):

| Service                                                     | Setting that points the legacy at it                                   | Stub or reason                                                                                                                                                                    |
| ----------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mail (symfony/mailer, `EmailSender`)                        | `MAILER_DSN`                                                           | `parity/stubs/mail/`, an SMTP server on `PARITY_MAIL_PORT`; tests read it through `readMail()`                                                                                    |
| Messenger                                                   | none                                                                   | Not installed (no `messenger.yaml`); mail is sent synchronously, so `MESSENGER_TRANSPORT_DSN` is not set                                                                          |
| File storage (oneup/flysystem, vich uploader, liip imagine) | none                                                                   | Local adapter under the legacy `var/files`; no network                                                                                                                            |
| HTTP clients, AWS SDK                                       | none                                                                   | Not in `composer.json`; the API makes no outside HTTP call                                                                                                                        |
| Google Calendar                                             | `GOOGLE_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` in `.env` | No stub: `google/apiclient` is not in `composer.json` and nothing in `src/` or `config/` calls Google; `User` (`google_*` columns) and `Task` (`google_event_id`) only store data |
| Database                                                    | `DATABASE_URL`                                                         | The parity PostgreSQL itself                                                                                                                                                      |

## Legacy defects recorded as they are

A golden records what the legacy answers, defects included; the harness never patches the legacy to hide one.

- **The legacy sends no mail.** `config/packages/twig.yaml` sets `default_path` to `%kernel.project_dir%/templates`, but the mail views are in `src/Resources/views/emails/`, there is no `templates/` directory, and neither Dockerfile adds one. `EmailSender` renders `emails/<name>` and Twig fails with `There are no registered paths for namespace "__main__"`, so the request answers 500 and no mail is sent. Two endpoints use `EmailSender` and are affected: the client remind-password endpoint (`api:POST /frontend/remind/password`, `ClientRemindPasswordCollectionController`, `remind.html.twig`) and the client signup endpoint (`api:POST /frontend/signup`, `ClientSignupPostCollectionController`, `signup.html.twig`).
- The smoke golden `remind-password.json` records the 500 with its body normalised, the reset token row the request stored, and an empty `mail` (the stub's inbox). The signup endpoint is recorded by the task that records the auth area.
- `MAILER_DSN` stays on the mail stub, so any mail the legacy did send would be recorded. That the stub records mail is proven by `parity/stubs/mail/server.unit.spec.ts`, which sends one through SMTP.
- The harness adds no `templates` link to the legacy copy: that would record behaviour the legacy's own setup does not have.
