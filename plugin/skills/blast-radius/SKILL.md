---
name: blast-radius
description: Before changing something, map everything it affects: callers, data, config, tests, docs, deploys, and people. Use before a risky change, migration or deletion.
disable-model-invocation: true
metadata:
  stage: design
  tier: product
---
# Blast radius

List what could break before you change it.

1. **Define the change** in one sentence.
2. **Find direct users:** search for callers and imports (`rg`), type usages, config keys, environment variables, database columns, API routes, events, feature flags.
3. **Find indirect users:** other services, scheduled jobs, dashboards, docs, SDKs, customers.
4. **Find what tests cover** these paths, and what they do not.
5. **Rate each affected item** (certain, likely, possible) and its impact (breaks, degrades, cosmetic).
6. **Decide the safeguards:** tests to add first, a feature flag, a staged rollout, a rollback path, a deprecation window.
7. **Report:** a table of affected items and the plan to keep each safe. If an item is unknown, say so; do not assume zero.

Output feeds Restructure and Ship jobs. Save to `docs/arcstack/<topic>/blast-radius.md` for Product changes.
