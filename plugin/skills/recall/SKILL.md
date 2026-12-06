---
name: recall
description: Recover what was decided or done before from the repo, logs and notes, so work resumes without re-deriving. Use when the user says "what did we decide about X?" or returns to old work.
disable-model-invocation: true
metadata:
  stage: align
  tier: opt
---
# Recall

1. Search in this order: `docs/adr/`, `docs/arcstack/<topic>/`, `GLOSSARY.md`, `.arcstack/runs/` decision logs, handoff notes, `git log --grep`, closed PRs and issues.
2. Report the **decision**, the **reason**, the **date and source** (file or commit), and whether anything later superseded it.
3. If sources conflict, show both and say which is newer.
4. If you find nothing, say so; do not reconstruct from memory or guess.
5. Offer to write a short ADR if an important decision exists only in a chat or commit message.
