---
name: setup
description: One-time (re-runnable) project setup: doctor check, tracker, doc locations, role-to-model map, protected paths, repo recipe, and a short AGENTS.md index. Use when starting arcStack in a repo or changing its configuration.
disable-model-invocation: true
metadata:
  stage: meta
  tier: any
---
# Setup

Configure arcStack for this repo. Safe to re-run: never overwrite a file the owner has edited; show a diff and let them accept it. Ask one question at a time and propose a default for each.

## 1. Doctor
Run `node ${CLAUDE_SKILL_DIR}/scripts/doctor.mjs`. It reports git, gh, Node, Python, a browser tool, the default branch and whether the guard hook can run. Read the report out; do not install anything without asking.

## 2. Choices (each has a default)
1. **Tracker**: local markdown (default) or GitHub Issues. Local needs nothing.
2. **Doc locations**: defaults in `skills/arcstack/references/artifacts.md`.
3. **Label vocabulary** for triage (default: `needs-triage`, `needs-info`, `ready`, `in-progress`, `blocked`, `wontfix`).
4. **Role-to-model map**: lead, implementer, researcher (cheap, read-only), reviewer (independent). Never hard-code model names in skills; record the owner's choice in `.arcstack/config.json`. Leave effort at each model's default.
5. **Protected paths** for the guard hook, beyond the built-in list (settings, hooks, arcStack config).
6. **Pull requests**: after the plan gate, open a draft PR automatically (default) or always ask.
7. **Merge when confident**: off by default. Enable only if a read-only check (`gh api repos/{owner}/{repo}/branches/{default}/protection`) shows required status checks. arcStack never changes branch protection.

## 3. Files to write (each shown as a diff first)
- `.arcstack/config.json` (git-ignored; `schema_version: 1`, `router`, `roles`, `guard`, `merge_when_confident`).
- `docs/arcstack/recipe.json`: the commands the repo uses, so skills never guess.
```json
{ "schema_version": 1, "install": "npm ci", "check": "npm run lint && npm test", "test": "npm test",
  "build": "npm run build", "run": "npm run dev", "verify": "npm run verify",
  "env_files": [".env.local"], "base_branch": "main" }
```
- `AGENTS.md`: a short **index**, at most about 300 lines: one-paragraph summary, the commands from the recipe, the rules that matter, and a table saying which doc to read when. No long context dumps; it loads on every message. If the host reads `CLAUDE.md` rather than `AGENTS.md`, write a one-line `CLAUDE.md` that points to it.
- Context docs under `docs/arcstack/context/` (`prd.md`, `tech-stack.md`, `design.md`, `architecture.md`, `conventions.md`) as short stubs with headings and a question per heading; `GLOSSARY.md` at the root.
- `.gitignore` entries: `.arcstack/`, `spikes/`.
- A suggested `permissions.deny` snippet for secrets and the settings and hook files, printed for the owner to paste into their settings. Do not edit settings yourself.

## 4. Finish
Print what was written, what was skipped, and the first command to try: `/arcstack spike <something throwaway>`.

## Rules
- Never change branch protection, hooks or permission settings yourself.
- If other skill packs are installed, list names or triggers that would collide and let the owner choose. Never disable another pack.
