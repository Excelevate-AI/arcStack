---
name: interrogate
description: Adversarial, fresh-context review that tries to break a change: wrong assumptions, missing cases, hidden coupling, rollback risk. Use before a Product release or when a change is high-stakes.
disable-model-invocation: true
metadata:
  stage: review
  tier: product
---
# Interrogate

Review as a sceptic with no stake in the code. Use a fresh sub-agent (or another model) so it does not inherit the author's blind spots.

1. **Give the reviewer** only the brief, the spec and the diff, not the author's reasoning.
2. **Ask it to find:** requirements not met, behaviour that changed without a test, assumptions that may be false, inputs that break it, failure and rollback paths, security and data risks, coupling to code not in the diff, and how it would fail in production.
3. **Demand evidence** for each finding (a failing input, a line reference). Discard findings without any.
4. **Triage** with the author: confirmed, disputed (with reasons), invalid. Fix confirmed ones, re-run the checks, and re-review the fixes.
5. **Report** to the owner: what was found, what was fixed, what remains and why it is accepted.

Rules: do not defend the code in this step; do not water down findings; if two reviewers disagree, record how it was resolved. This complements `code-review` and `doubt`; it does not replace human review for auth, money and data.
