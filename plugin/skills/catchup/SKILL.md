---
name: catchup
description: Summarise what changed since the owner last looked (commits, PRs, decisions, open questions) as a short brief with a diagram. Use when returning after a break or after an autonomous run.
disable-model-invocation: true
metadata:
  stage: align
  tier: opt
---
# Catch up

1. Establish the baseline: the last commit or time the owner mentions, or the last run's start.
2. Gather: commits and merged or open PRs since then, changed files grouped by area, decisions in the log, failing checks, and anything waiting on the owner.
3. Write a brief (one screen):
   - **What happened** in five bullets, outcome first.
   - **What needs you**, each with the exact command or link.
   - **What changed shape:** a Mermaid diagram if structure changed.
   - **Risks and open questions.**
4. Offer a longer version as an HTML or Markdown file in `docs/arcstack/runs/` only if asked.

Facts only: link to commits and PRs; do not narrate effort.
