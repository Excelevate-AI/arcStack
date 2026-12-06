---
name: performance
description: Optimise only what is measured: set a budget, take a baseline, find the cause, change one thing, re-measure. Use when something is slow, heavy or costly, or before claiming a speedup.
metadata:
  stage: verify
  tier: feature
---
# Performance

Measure first and explain the number (principle 07).

1. **Budget:** the target (p95 latency, memory, bundle size, queries per request, cost). Without a target there is no "done".
2. **Baseline:** measure with the project's own tooling, in a stated environment, several runs. Save the numbers.
3. **Find the cause:** profile, trace or read the query plan. Name where the time or cost goes.
4. **One hypothesis, one change.** Predict the effect before measuring.
5. **Re-measure.** Keep the change only if the number moved for the predicted reason. Otherwise revert.
6. **Typical causes, in order:** N+1 queries and missing indexes; repeated work that could be cached; unbounded lists and payloads; synchronous work that could be queued; large bundles and images; needless renders.
7. **Guard it:** add a budget check to CI or a benchmark so the gain stays.
8. **Report** before, after, the cause, and the trade-off paid.

Do not trade correctness or readability for a gain you cannot measure. Checklist: `${CLAUDE_PLUGIN_ROOT}/references/performance-checklist.md`. For a read-only audit use the `performance-auditor` agent.
