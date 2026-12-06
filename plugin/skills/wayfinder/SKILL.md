---
name: wayfinder
description: Cut work too big for one session into scopes with an order, checkpoints and hand-offs, so progress survives across sessions. Use when a project will take many sessions or PRs.
disable-model-invocation: true
metadata:
  stage: define
  tier: product
---
# Wayfinder

Find a path through work that no single session can hold.

1. **Describe the destination** in a paragraph and the three things that must be true when you arrive.
2. **List the territory:** areas of the codebase or system the work crosses.
3. **Cut into scopes**, each one session of work (a few hundred thousand tokens at most; measure yours), each ending in something verified and mergeable.
4. **Order** by dependency and risk; put the foundation first, then the riskiest slice.
5. **For each scope write:** the goal, the entry point (files, docs to read), the exit check, and what to hand to the next scope.
6. **Mark checkpoints** where the owner should look, and where the plan should be re-examined.
7. **Save** to `docs/arcstack/<topic>/path.md`. Each scope becomes a stacked PR.

At each scope's end, update the path file with what changed, then `/arcstack:handoff` to the next session.
