---
name: prototype
description: Build a throwaway prototype (a script, a state sketch, or UI variants) to learn which design is right before committing. Use when a question is best answered by trying it.
metadata:
  stage: design
  tier: spike
---
# Prototype

Learn by building something you intend to throw away.

1. **Write the question** the prototype answers ("does this sync approach feel instant?"). If you cannot, do not build.
2. **Pick the form:** a runnable script or CLI for logic; a single file with in-memory state for a data model; two to five visual variants side by side for UI (lock one, do not average them).
3. **Isolate it:** `spikes/<name>/` (git-ignored) or a `spike/<name>` branch. Never on the default branch, never wired into production.
4. **Time box it** (an hour or two). Skip tests, error handling and polish, except where they are the question.
5. **Run it and observe;** write down what surprised you.
6. **Decide:** throw away, or promote. Promoting carries the findings into `docs/arcstack/<topic>/evidence.md` and rebuilds properly under Feature or Product rules.

Label it as a prototype in its README. Never ship prototype code.
