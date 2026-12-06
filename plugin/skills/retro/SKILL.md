---
name: retro
description: Look back on a finished piece of work: what went well, what went badly, root causes, and what to change in the process, tools or docs. Use at the end of a project, scope or incident.
disable-model-invocation: true
metadata:
  stage: learn
  tier: product
---
# Retro

1. **Gather facts:** the plan versus what happened, the timeline, the decision log, failed checks, rework, review comments, surprises.
2. **What went well,** specifically, and why (to repeat it).
3. **What went badly,** specifically. For each, ask why until you reach a cause in a process, tool, doc or assumption (not a person).
4. **Where did the agent struggle?** Read the run records. Wrong files, repeated mistakes, missing context, slow checks, flaky tests, unclear docs.
5. **Choose at most three changes** with the highest payoff, and encode each in structure (principle 04): a test, a hook, a doc fix, a skill edit, a script, a checklist.
6. **Make the changes** now, or write them as tickets with owners.
7. **Record** the retro in `docs/arcstack/<topic>/retro.md`.

Blameless, concrete, short. A retro with no change made is only a story.
