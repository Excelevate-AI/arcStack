---
name: deprecation-and-migration
description: Retire old code, APIs or data safely: announce, add the replacement, migrate every caller, measure usage, then delete. Use when removing or replacing a feature, API, dependency or schema.
metadata:
  stage: ship
  tier: opt
---
# Deprecation and migration

Code is a liability; removing it is work that must be planned.

1. **Decide to retire it,** with the reason and a date. List callers and data (the owner can run `/arcstack:blast-radius` for a full map).
2. **Build the replacement first** and make it the default for new code.
3. **Announce:** changelog, docs, warnings in logs or responses, and a direct note to known users, with the removal date.
4. **Migrate callers** one by one, in small PRs, proving each still works. Provide a codemod or guide for external users.
5. **Measure usage** of the old path (logs, metrics). Do not delete while real usage exists.
6. **Data migrations:** expand, migrate, contract. Add the new shape, backfill, switch reads, switch writes, then remove the old shape in a later release. Every step is reversible and idempotent (principle 12).
7. **Delete** in its own change once usage is zero. Remove the flags, docs and tests with it.
8. **Record** the decision in an ADR.

Principle 14: migrate callers, then delete. Never keep two paths forever.
