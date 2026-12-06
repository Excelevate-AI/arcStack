---
name: write-skill
description: Write or revise an arcStack skill: frontmatter, a trigger-style description, a short body with progressive disclosure, and a check that it works. Use when creating or editing any SKILL.md.
metadata:
  stage: meta
  tier: any
---
# Write a skill

A skill is a folder with a `SKILL.md`. Its description decides when it fires; its body decides how well it runs.

## Anatomy
```
skills/<name>/
  SKILL.md        frontmatter + the process (aim for 250 lines, never over 400)
  references/     detail loaded only when needed
  scripts/        code the skill runs (tested in tests/, never writes into the plugin folder)
```
Frontmatter: `name` (equals the folder), `description`, `disable-model-invocation: true` for user-invoked skills, and arcStack's own fields under `metadata:` (`stage`, `tier`). Nothing else.

## Steps
1. **One job.** If you need "and" to describe it, it is two skills.
2. **Description** = what it does + "Use when ...". At most 250 characters for model-invoked skills. Write the situations that should trigger it in the user's words. Make it unlike its neighbours' descriptions.
3. **Choose the invocation.** Model-invoked only if it must fire on its own (the budget is about 29 skills). Everything else is user-invoked and costs nothing while idle.
4. **Body**: purpose in one line, when to use and not use, numbered process, rules, a "red flags" table (the excuse and the reality), and a "done when" check. Use imperative voice. Prefer a template or example to a paragraph of advice.
5. **Move detail out**: long checklists and examples go in `references/` and are linked with `${CLAUDE_PLUGIN_ROOT}/...`.
6. **Dependencies**: call another model-invoked skill by telling the model to use the Skill tool with its name. A stage skill never follows a user-invoked skill; it tells the user to run `/arcstack:<name>`. Only the router and Autonomous mode may.
7. **Test it**: add a routing case (a prompt that should trigger it and one that should not) to `evals/routing.json`, then run `node scripts/check.mjs`.
8. **Try it on a real task** without the skill, then with it. If the output is not better, the skill is not done.

## Red flags
| Excuse | Reality |
|---|---|
| "I'll cover everything in one skill" | Long skills are skimmed; split by job. |
| "A vague description is safer" | It collides with its neighbours and fires at the wrong time. |
| "The model knows this already" | Then the skill adds nothing; keep only what it gets wrong. |
