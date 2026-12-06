---
name: decision-log
description: Keep an append-only log of decisions made without asking, with reasons, models used and what is waiting on the owner. Use in Autonomous runs or whenever decisions must be explained later.
disable-model-invocation: true
metadata:
  stage: meta
  tier: product
---
# Decision log

A run that decides on the owner's behalf must be explainable afterwards. The log is local by default: `.arcstack/runs/<run-id>/decisions.tsv`. The owner can copy it to `docs/arcstack/runs/` to commit it.

## Format (tab-separated, one line per entry)
`time  kind  decision  reason  evidence  status`

- **kind**: `decision`, `assumption`, `grant`, `waiting-on-you`, `override`.
- **decision**: what was chosen, in one sentence.
- **reason**: why, in one sentence, naming the principle or constraint.
- **evidence**: a command, file path or commit that shows it.
- **status**: `open`, `confirmed`, `wrong`.

## Rules
- Append only; correct a past line by adding a new one.
- Log every assumption, every grant (what, target, expiry), every skipped gated action (with the exact command the owner should run), and every override of the router's job or size.
- Record the model in use and where the context behind a decision lives, so the result can be reproduced.
- Never write secrets or personal data. Redact patterns that look like tokens.
- At the end of a run, summarise open entries into the five-line report.

## Template
```
2026-05-01T10:02Z	assumption	Dates are stored in UTC	Spec silent; matches existing columns	db/schema.sql:44	open
2026-05-01T10:40Z	waiting-on-you	Merge PR 12	Merging is ask-first	gh pr merge 12 --squash	open
```
