---
name: verification-skill
description: Create or update the project's own verification skill: how to launch the app, check health, drive it, collect evidence, clean up, and keep a feature map. Use when autonomy needs a reliable way to prove changes work.
disable-model-invocation: true
metadata:
  stage: verify
  tier: product
---
# Verification skill

Agents are only as autonomous as their ability to verify. This skill builds that ability for *this* project.

## Create it
Write `.claude/skills/verify-<project>/SKILL.md` (a project skill, committed) with these sections, each a runnable command or recipe, taken from `docs/arcstack/recipe.json`:
1. **Launch:** start the app or service in a known state (ports, seed data, env). Wait for readiness.
2. **Doctor:** check preconditions (ports free, env files, dependencies, services up) and say what is wrong.
3. **Drive:** exercise the real behaviour like a user: browser steps, HTTP calls, CLI invocations. For sign-in, use a verified test account from a git-ignored env file.
4. **Evidence:** capture proof (exit codes, response bodies, screenshots, logs) into a run folder, with the commands used.
5. **Cleanup:** stop processes, remove temp data, never leave state that affects the next run.
6. **Feature map:** a table of features, how to verify each, and where the code lives. Keep it current.

## Maintain it
After each significant change or run: did verification miss anything that later failed? Did it struggle? Fix the verification skill, the scripts or the docs, not just the symptom. Refresh the feature map. Ask the agent where it struggled and fix the environment.

## Rules
- Independent evidence only: exit codes and parsed reports, never "it looked fine".
- A test-tampering check is part of verifying: flag any weakened, skipped or deleted test in the diff.
- Verification is continuous while building, not only at the end.
- Tests come from requirements, not from the code.
- Never store credentials in the skill; read them from the environment.
