---
name: why
description: Explain why code or a design is the way it is, using history, tickets, decisions and constraints, and say what is unknown. Use when the user asks "why was this built this way?". Read-only.
disable-model-invocation: true
metadata:
  stage: align
  tier: any
---
# Why it is so

Read-only.

1. **Find the evidence:** `git log -S` / `git blame` for the lines, the commit messages and linked PRs or issues, ADRs in `docs/adr/`, comments, tests that pin the behaviour.
2. **Reconstruct** the constraint or incident that led to the choice, with dates.
3. **Separate** three things: what the record states, what you infer, and what is unknown. Label each.
4. **Judge whether the reason still holds** today; if not, say what would be needed to change it.
5. **Offer the cheapest way to find out** the unknown (who to ask, what to test).

Never invent a motive. "No record explains this" is a valid answer.
