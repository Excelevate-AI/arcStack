---
name: constraints
description: Write explicit constraints (always, ask first, never; budgets; compatibility; compliance) before specifying or building. Use when a change has limits that must not be broken.
disable-model-invocation: true
metadata:
  stage: define
  tier: product
---
# Constraints

Constraints stop good ideas from breaking things nobody mentioned.

1. **Find them:** read the context docs, CI, existing contracts, and ask the owner for anything unwritten (deadlines, budgets, regulations, platforms, team skills, data rules).
2. **Classify each:**
   - **Always:** must hold in every change (run tests, keep API v1 stable).
   - **Ask first:** needs approval (schema change, new dependency, public API change).
   - **Never:** forbidden (touch billing code, store raw card data).
   - **Budget:** numbers (p95 under 300 ms, bundle under 200 KB, cost under $X per user).
3. **Make each checkable:** how would a reviewer or a test notice a violation?
4. **Find conflicts** between constraints and with the goal, and resolve them with the owner now.
5. Save to `docs/arcstack/<topic>/constraints.md` and link it from the spec.

Constraints the owner states in conversation are pinned: restate them at every stage boundary so they survive long sessions.
