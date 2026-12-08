# AGENTS.md

Rules for every change in this repository. Each is checked by a check (commands in [README.md](README.md)) or by a reviewer reading the diff. The design is in [ARCHITECTURE.md](ARCHITECTURE.md).

## Numbers

- A product file has at most 400 counted lines (blank lines and comments do not count). A function has complexity 20 at most.
- A folder holds at most 12 product files; a subfolder holds at least 3, unless it holds only subfolders and no file of its own (a grouping folder, anywhere, `src/` included). A file name does not repeat its folder. No folder is named `utils`, `helpers`, `misc` or `common`. Tests and fixtures do not count.
- The recorded suite folders `parity/api`, `parity/e2e`, `parity/scenarios` and `parity/golden`, with everything under them, are test and fixture folders: the structure check skips them.
- A change to the limits is made here and in the checks together.

## Size and shape

- Before a file passes about 85% of its limit, split it by responsibility in a move-only change. Never squeeze code under a limit.
- A new responsibility goes in its own file, named for it, in the folder of that responsibility.
- Search for an existing helper before writing one. Remove what a change leaves unused.

## Tests

- A test fails when the change is reverted. It checks behavior through the public interface: no private calls, no mock call counts, no large snapshots, fake time instead of sleeping.
- Product code never imports a test library.
- Never loosen, skip or delete a test, or raise a timeout, a retry count or a poll limit, to make a check pass.
- A recorded parity test or golden file is never edited to make the new code pass.

## Changes

- Make the smallest change that does the task. Fix the cause, not the symptom. Write one general rule, with no special case for one input or one name.
- Behavior stays as it is unless the task names a change. A capability goes away only when the task says so.
- Data changes are additive migrations. Existing tests keep their names, and assertions change only where the task says so.
- No new dependency unless the task needs it. Change a dependency through npm, never by editing `package-lock.json`.
- The legacy repositories are read-only, including the environment's copy under `/opt/legacy`.
- Run the checks before handing over. Every new check, test or lint rule goes into `.swarmloop.json` and the CI workflow in the same change.
- In a hand-over summary each Check item says `enforced by job <name>` or `checked by reading <file>`, never that a command passed.

## Code

- An outside service sits behind an interface of its kind.
- Time, configuration and logs each go through one place. The settings and their defaults live in `src/config/`; no value that belongs there is written in the code. The parity suite's settings and defaults live in `parity/harness/settings.ts`, because `parity/` never imports `src/`.
- A secret is never logged, put in a URL or sent to a client.

## Database

- Database changes are migrations, and a migration never edits an older one.

## Language

- Code, comments and commit messages are in English.
