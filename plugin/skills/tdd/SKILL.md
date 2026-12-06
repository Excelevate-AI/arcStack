---
name: tdd
description: Test-driven development: write a failing test for one behaviour, make it pass, refactor; bug fixes start with a failing regression test. Use when implementing logic or fixing a bug.
metadata:
  stage: build
  tier: feature
---
# Test-driven development

**Red, green, refactor, one behaviour at a time.** A test you have not seen fail proves nothing.

## The loop
1. **Pick one behaviour** from the spec or the bug. Write its name as a sentence.
2. **Red:** write one test through the public interface. Run it. It must fail, and for the right reason (read the message).
3. **Green:** write the least code that passes. Run the test, then the whole suite.
4. **Refactor** with the suite green: remove duplication, improve names. Run again.
5. Commit. Repeat for the next behaviour.

## Bugs (the Prove-It pattern)
1. Reproduce the failure as a test first. See it fail.
2. Fix the cause (not the symptom).
3. See the test pass and the full suite pass.
If no test can cover it, define an observable check and say what it is.

## Rules
- **Vertical slices:** one test, one implementation, repeat. Never write all tests first, then all code.
- **Behaviour, not implementation** (principle 23): call the public interface, assert on results; mock only at the system boundary (network, clock, filesystem, randomness).
- **Tests come from the requirements, not from the code**; otherwise they inherit its bugs.
- **Never weaken a test to get green.** Editing or deleting a test needs a stated reason (the requirement changed). Flag any `assert True`, skip, loosened assertion or deletion in your own diff and justify it.
- Show the failing and the passing output as evidence.
- Test patterns: `${CLAUDE_PLUGIN_ROOT}/references/testing-patterns.md`.

## Red flags
| Excuse | Reality |
|---|---|
| "I will write tests after" | You will write tests that match the code, bugs included. |
| "This is too small to test" | Small changes break things quietly. |
| "The test is flaky, rerun it" | Flaky is broken; find the shared state or timing. |
| "I mocked the database to be safe" | Then the test proves nothing about the database. |

## Done when
Each behaviour has a test that was seen to fail then pass, the full suite passes, and no test was weakened.
