# arcStack

A Claude Code plugin: one flow for every software job. Source of the installable plugin is `plugin/`.

## Commands
- `node scripts/check.mjs`: all validators, routing eval, catalogue check, secret scan.
- `node --test tests/*.test.mjs`: unit tests.
- `node scripts/gen-catalogue.mjs`: regenerate `docs/skills.md`.

## Rules
- Branch off the default branch; never push to it. Open PRs as drafts.
- Skills follow `docs/writing-a-skill.md`. Frontmatter is `name`, `description`, optional `disable-model-invocation`, and `metadata` with `stage` and `tier`.
- Model-invoked skills are capped at 35 and 7,500 description characters. Add routing cases for each.
- Do not edit `plugin/hooks/*` without a matching test in `tests/`.
- Never weaken or delete a test to make a check pass.

## Where to look
| To change | Read |
|---|---|
| The router, sizes, jobs | `plugin/skills/arcstack/SKILL.md`, `plugin/skills/arcstack/playbooks/` |
| Safety | `docs/safety.md`, `plugin/skills/arcstack/references/permissions.md`, `docs/hooks.md` |
| A skill | `docs/writing-a-skill.md`, `plugin/skills/<name>/SKILL.md` |
| Routing quality | `evals/README.md`, `evals/routing.json` |
