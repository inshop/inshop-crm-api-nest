# Parity harness

The parity harness records what the legacy API does and compares it with what the new API does. It is the mechanism of rules 1 to 5 of Part 1 of [ARCHITECTURE.md](../ARCHITECTURE.md). Its code is in `parity/harness/`, its recorded tests in `parity/api/<area>/` and its goldens in `parity/golden/api/<area>/`. `parity/` never imports `src/`.

## Settings and target

Every setting and its default is in `parity/harness/settings.ts` and listed in `.env.example`. `PARITY_TARGET` (`legacy` or `new`, default `legacy`) picks the base URL and the database the tests use (`parity/harness/target.ts`); `new` is this repository's API. `PARITY_MODE` is `compare` (default) or `record`.

## Start

`npm run parity:up` (`stack/up.ts`) starts PostgreSQL and restores the snapshot, starts the stubs, and for the legacy target php-fpm8.1 and nginx serving `/opt/legacy/api/public` (copied under `PARITY_RUN_DIR`, so `/opt/legacy` is never written; the copy links `templates` to `src/Resources/views`, because the legacy `twig.yaml` reads `templates/` while its mail views live in `src/Resources/views`, and without the link the remind-password mail cannot render). The legacy `.env` values plus the test settings (`DATABASE_URL`, the test JWT keypair in `parity/fixtures/jwt/`, `MAILER_DSN` on the mail stub) are built in `stack/legacy.ts`. `npm run parity:down` stops every process by its pid file.

Every process (PostgreSQL, php-fpm, nginx, every `php bin/console` call, the stubs) is started through `stack/processes.ts`, which adds the environment of `stack/clock.ts`: libfaketime freezes wall time at `PARITY_CLOCK`, so all of them run on the same fixed instant.

The suite hooks are in `parity/jest.config.json`: `suite-setup.ts` (refuse a record run on another target, then `up`), `suite-teardown.ts` (`down`) and `file-setup.ts` (before each test file: restore the snapshot and clear the mail inbox; after it: close the database connection).

## Snapshot

`parity/fixtures/legacy.sql` is the state every test file starts from. Remake it with `npm run parity:snapshot`: it runs the steps of the legacy `setup.sh` (schema, migrations, doctrine fixtures load) on the fixed clock, with the Faker seeds set in `parity/fixtures/seed.php`, then `pg_dump`, and removes the random `\restrict` lines so the dump is the same each time.

## Record and the guard

`npm run parity:record` runs the suite with `PARITY_MODE=record`. `golden/guard.ts` (`assertRecordAllowed`) throws unless the target is legacy, and runs before any golden is written. A golden is never edited by hand.

## Normalise

`normalise/core.ts` replaces the values every area shares (JWTs, refresh tokens) with numbered placeholders such as `<jwt:1>`. `normalise/registry.ts` loads every `parity/api/*/normalise.ts` and `parity/e2e/*/normalise.ts`; each default-exports a `Rule[]` (`{ claim, placeholder, match? }`, where `claim` is the one key it rewrites). To add rules, an area creates `parity/api/<area>/normalise.ts` beside its tests and touches no other file. Two rules that claim the same key (the core included) make the registry throw, naming both files. Rules apply the same way to both targets.

## Compare

`golden/check.ts` (`checkGolden`) normalises the captured record (`golden/capture.ts`: status, kept headers, JSON body, optional database rows and mail) and formats it with sorted keys and 2-space JSON. In compare mode it returns that text and the golden's text; the test asserts they are equal byte for byte. A missing golden throws with its path.

## Row ids

A test names the coverage-list rows it records in its title as `[P:<id>]`; record mode writes them into the golden's `meta.rows`. An endpoint id is `api:<METHOD> <path as php bin/console debug:router prints it>`, for example `api:GET /roles.{_format}`. The golden file name is the title without its tags, as a slug.

## Logins

`auth/login.ts` has `loginAsUser`, `loginAsGroup` and `loginAsRole`, each a `POST /login` (json_login) that returns the JWT and the gesdinet refresh token, cached per test file. `auth/principals.ts` lists the fixture user (`demo`/`demo`), the group `Demo` and every role of `RoleFixtures`. For a group or role no fixture user holds, `auth/grant.ts` creates a user through SQL on the snapshot. `parity/api/smoke/logins.spec.ts` proves each principal gets a token on the legacy API.

## Stubs

Every outside service gets one stub under `parity/stubs/<service>/` that records into `PARITY_RUN_DIR`. The legacy code was searched (`composer.json`, `config/packages/*.yaml`, `src/`):

| Service                                                     | Setting that points the legacy at it | Stub or reason                                                                                           |
| ----------------------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Mail (symfony/mailer, `EmailSender`)                        | `MAILER_DSN`                         | `parity/stubs/mail/`, an SMTP server on `PARITY_MAIL_PORT`; tests read it through `readMail()`           |
| Messenger                                                   | none                                 | Not installed (no `messenger.yaml`); mail is sent synchronously, so `MESSENGER_TRANSPORT_DSN` is not set |
| File storage (oneup/flysystem, vich uploader, liip imagine) | none                                 | Local adapter under the legacy `var/files`; no network                                                   |
| HTTP clients, AWS SDK                                       | none                                 | Not in `composer.json`; the API makes no outside HTTP call                                               |
| Database                                                    | `DATABASE_URL`                       | The parity PostgreSQL itself                                                                             |
