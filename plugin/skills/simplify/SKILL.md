---
name: simplify
description: Reduce complexity without changing behaviour: remove dead code, flatten structure, rename, and delete needless abstraction, proved by unchanged tests. Use after a change works, or when code is hard to read.
metadata:
  stage: review
  tier: feature
---
# Simplify

Behaviour stays the same; the code gets easier to read and change.

1. **Check there is a safety net:** the tests that cover this code pass. If they do not exist, write characterisation tests first.
2. **Find the complexity:** deep nesting, long functions, flags that change meaning, duplicate logic, wrappers that only forward, options nobody uses, comments that explain confusing code.
3. **Apply one simplification at a time:** delete dead code; inline needless indirection; extract a function only to give a name to an idea; flatten with early returns; replace conditionals with data; rename for the domain's words.
4. **Run the tests after each step.** Revert any step that changes behaviour.
5. **Do not mix** simplification with a feature or bug fix in one commit.
6. **Judge by the reader:** would a newcomer understand this in half the time?

Principle 22 (subtract before adding) and 11 (the least code that fully solves it).
