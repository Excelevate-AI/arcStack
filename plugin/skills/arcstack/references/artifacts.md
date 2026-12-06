# Artifacts

The only interface between `spec`, `plan` and `implement`, so storage can change without touching the skills.

## Default: local markdown
```
docs/arcstack/context/        prd.md tech-stack.md design.md architecture.md conventions.md
docs/arcstack/<topic>/        spec.md plan.md evidence.md tickets/NN-slug.md
docs/adr/NNNN-title.md      decisions
GLOSSARY.md                 project vocabulary (repo root)
.arcstack/                    git-ignored machine state: config.json, run.json, runs/<id>/log.jsonl, decision log
```
Spikes write nothing until promoted. Nothing arcStack writes goes into the plugin folder.

## Optional tracker
`/arcstack:setup` can switch tickets to GitHub Issues (or another tracker). `spec`, `plan`, `triage` and `implement` then read and publish there through `gh`.

## Frontmatter
Every artifact starts with:
```
---
schema_version: 1
status: draft | approved | in-progress | done | dropped
built_from: [path, ...]
---
```
A ticket adds `blocked_by: [NN, ...]`. `assumptions` is a list of `{text, owner, check_when, status: provisional|confirmed|wrong}`.

## Acceptance (Product)
An artifact is accepted when: required sections are present, every question for its stage is answered, any disagreement between second opinions is recorded with how it was resolved, and it agrees with the artifacts it is built from (a conflict is recorded as an explicit decision, not smoothed over). A Product stage does not start until its `built_from` artifacts exist; Feature warns instead.

## Re-running setup
Never overwrite a file the owner edited. Show a diff to accept.
