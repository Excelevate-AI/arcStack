---
name: principles
description: 24 one-rule engineering principles (prove it works, fix root causes, subtract before adding, and more). Use when making a design or implementation choice, or when asked which principle applies.
metadata:
  stage: meta
  tier: any
---
# Principles

Short rules that settle most engineering arguments. Read the one that applies; do not load all 24.

| # | Principle | One line |
|---|---|---|
| 01 | question-the-premise | Check that the problem is the right problem before solving it. |
| 02 | respect-boundaries | Validate at the edge; trust what is inside. |
| 03 | build-the-lever | If a task will repeat, build the tool once. |
| 04 | encode-lessons-in-structure | Turn a lesson into a test, type or hook, not a reminder. |
| 05 | explore-the-options | Name at least three designs before choosing one. |
| 06 | start-from-the-experience | Begin with what the user sees and does. |
| 07 | explain-the-number | A metric without a cause is a coincidence. |
| 08 | fix-root-causes | Remove the cause, not the symptom. |
| 09 | think-in-foundations | Fix the base layer before the layers above it. |
| 10 | guard-the-context | Context is scarce; spend it on what changes the answer. |
| 11 | be-lazy-on-purpose | The least code that fully solves it wins. |
| 12 | make-operations-idempotent | Running it twice must equal running it once. |
| 13 | model-the-domain | Name things as the business does. |
| 14 | migrate-then-delete | Move every caller, then delete the old API. |
| 15 | minimise-reader-load | Write for the person reading it cold. |
| 16 | never-block-on-the-human | On reversible work, decide, record, continue. |
| 17 | outcomes-over-activity | Judge work by the result, not the effort. |
| 18 | prove-it-works | Run it and show the evidence before saying done. |
| 19 | redesign-from-first-principles | When patches pile up, derive the design again. |
| 20 | separate-before-sharing | Split shared state before running things in parallel. |
| 21 | sequence-verifiable-units | Order work so each step can be checked alone. |
| 22 | subtract-before-adding | Delete what is not needed before adding what is. |
| 23 | test-behaviour-not-implementation | Tests should survive a refactor. |
| 24 | let-the-types-work | Make illegal states unrepresentable. |

Each principle has a file in `references/NN-name.md` with when it applies, how to apply it, and the usual excuse for skipping it. The shared definition of done is in `${CLAUDE_PLUGIN_ROOT}/references/definition-of-done.md`.

## Using them
Cite the principle by number in a decision log or review comment ("violates 22"). If two principles conflict, say which wins and why; proving it works (18) beats being lazy (11).
