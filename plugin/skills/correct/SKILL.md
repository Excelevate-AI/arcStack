---
name: correct
description: Apply a correction the owner gave across everything it affects, and make the mistake structurally harder to repeat. Use when the user says "that is wrong, fix it everywhere" or repeats a correction.
disable-model-invocation: true
metadata:
  stage: review
  tier: opt
---
# Correct

A correction is a lesson, not just a patch.

1. **Restate the correction** in one line and confirm it.
2. **Find every place it applies:** search code, tests, docs, comments, config, prompts and skills for the wrong pattern or fact.
3. **Fix them all** in small commits; run the tests.
4. **Encode the lesson** in structure (principle 04), strongest first: a type that forbids it, a test that fails on it, a lint rule or hook, a line in `AGENTS.md` or the relevant skill.
5. **Report:** how many places were fixed, and which mechanism now prevents a repeat.
6. If the correction conflicts with an earlier decision, show both and ask which stands; update the ADR.
