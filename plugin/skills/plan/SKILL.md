---
name: plan
description: Break an approved spec into ordered, verifiable, vertical-slice tickets with acceptance checks and dependencies. Use when work needs more than one step or session, after the spec or brief is agreed.
disable-model-invocation: true
metadata:
  stage: define
  tier: feature
---
# Plan

## Process
1. **Read-only first.** Read the spec, the design package (Product) and the code. Change nothing.
2. **Map dependencies:** what must exist before what.
3. **Cut vertical slices**, each a thin path through every layer that works end to end and can be demonstrated. Never "all the database, then all the API".
4. **Order for learning:** the riskiest or most uncertain slice first; foundation (scaffold, env, verification) before features.
5. **Write each ticket** to `docs/arcstack/<topic>/tickets/NN-slug.md` (or the tracker):
   ```
   ---
   schema_version: 1
   status: draft
   blocked_by: []
   built_from: [spec.md]
   ---
   # NN Title
   **Outcome:** what works after this.
   **Acceptance:** commands and observable results.
   **Touches:** files or areas.
   **Size:** fits in one session; if not, split it.
   ```
6. **Traceability check (Product):** every component, permission, state and verification rule in the design package appears in a ticket; anything a ticket adds that the design lacks is justified or removed.
7. **Review the plan** with the owner: order, risks, anything cut. Product: this is Gate 1 together with the design package.

## Rules
- Every ticket has an acceptance check someone else can run.
- No ticket that cannot be verified alone.
- A plan is a living file; update it when reality differs.
