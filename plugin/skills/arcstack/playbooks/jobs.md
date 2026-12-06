# Job paths

Each path is made of skills. The size sets how much rigor each step gets: Spike is the smallest check that proves it, Feature adds tests and review, Product adds full verification, `interrogate` and the two gates.

## Fix
1. `debug`: reproduce, localise, find the root cause. Fix the cause, not the symptom.
2. `tdd`: a failing regression test first. Never weaken or delete an existing test to get green.
3. Fix. Run the full suite and show the real output.
4. `code-review`, then `pr` (body written; opened only as `references/permissions.md` allows).

## Restructure
1. `blast-radius`: list everything the change touches.
2. `architect` if the shape changes.
3. Small verified steps (`build-incrementally`). Subtract before adding. Migrate callers first, then delete the old API.
4. Prove behaviour is preserved (same tests, no edits to them), then review.

## Improve
1. `performance`: measure first and explain the number.
2. One hypothesis at a time, with before and after numbers.
3. Keep only changes the numbers justify. Review.

## Understand (read-only)
`how` for mechanics, `why` for history and intent, `teach` for the learner's level, `recall` for what was decided before. Write nothing unless asked.

## Review (someone else's change)
`code-review` across five axes, plus `interrogate`, `security` and `accessibility` as the diff warrants. Report; do not fix unless asked.

## Ship
`ship` (checklist, staged rollout, rollback as a revert PR), `ci-cd`, `observability`, `pr`. Merging and deploying stay confirm-class.

## Decide
The discover family: `discover-find-problems`, `discover-frame`, `idea-refine`, `venture-assessment`, `smoke-test`, `pricing-strategy`. Output is a recommendation with evidence, never code.

## Resume
`handoff` notes or `recall`, then re-enter the job's own path where it stopped. Before repeating an action with lasting effect (commit, push, migration, ticket), check it did not already happen.

## Document
`docs-and-adrs`, with `how` and `why` for facts and `unslop` for tone. Reads code, writes only docs.

## Tune
Change arcStack itself: `write-skill`, `setup`, `automate-me`, `correct`, `no-prose`. Validate with `node scripts/check.mjs`. Protected paths (hooks, settings) change only with the owner's explicit approval inside this job.
