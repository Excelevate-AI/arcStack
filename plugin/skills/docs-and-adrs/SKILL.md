---
name: docs-and-adrs
description: Write documentation that earns its keep: ADRs for decisions, a README that gets people running, API docs with examples, and changelogs. Use when making a decision worth recording or when behaviour or setup changes.
metadata:
  stage: ship
  tier: feature
---
# Documentation and ADRs

Document the why and the how-to-start; let the code say the what.

## ADR (architecture decision record)
`docs/adr/NNNN-short-title.md`:
```
# NNNN Title
Status: proposed | accepted | superseded by NNNN
Context: the forces and constraints.
Decision: what we chose, in one or two sentences.
Options considered: each with why it lost.
Consequences: what gets easier, what gets harder.
```
Write one for any choice that is costly to reverse or that a newcomer would question. Never edit an accepted ADR; supersede it.

## README
Goal in one line; quick start that works from a clean machine (test it); how to run tests; where the docs are; how to contribute.

## API and reference docs
Examples that run, error cases, and what is guaranteed. Generate from types where possible.

## Writing rules
- Lead with the point; use the reader's words; one idea per sentence (principle 15).
- Keep docs next to the code they describe and update them in the same PR.
- Release notes say what changed for the user, and what they must do.
- Facts come from the code, not memory (the owner can run `/arcstack:how` and `/arcstack:why`); suggest `/arcstack:unslop` on the result.
