---
name: doubt
description: Challenge your own finished change: assume it is wrong, list the ways, and test each before presenting it. Use before declaring a risky or complex change done.
disable-model-invocation: true
metadata:
  stage: build
  tier: product
---
# Doubt

Assume the change is wrong, then try to prove it.

1. **State the claim:** "this change does X and nothing else".
2. **List ten ways it could be wrong:** an unhandled input, a caller you did not check, a race, a changed default, a missed environment, a test that cannot fail, a cached value, a time zone, an error path, an unrelated behaviour now different.
3. **Test each** that is cheap to test: run it, add a case, search for callers. Mark each *refuted*, *confirmed (fixed)* or *unchecked (why)*.
4. **Check the tests:** break the code on purpose in one place; does a test fail? If not, the test is empty.
5. **Reread the diff** as a reviewer who dislikes it.
6. **Report** only what survived: what you tried, what you found and fixed, and what remains unchecked.

Do this before `interrogate`; it is your own pass, not a replacement for an independent review.
