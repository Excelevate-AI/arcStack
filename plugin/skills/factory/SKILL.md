---
name: factory
description: Run a ticket-to-verified-change pipeline with separate planner, maker and checker agents, a triage step that asks when vague, and a log. Use for a fully agent-run build of well-specified work.
disable-model-invocation: true
metadata:
  stage: build
  tier: product
---
# Factory

An assembly line with independent checking. The maker never marks its own work done.

## Roles (agents in `${CLAUDE_PLUGIN_ROOT}/agents/`)
- **planner:** turns the spec into tickets.
- **maker:** builds one ticket test-first.
- **checker:** verifies from the acceptance check, in a fresh context.
- **explorer:** answers questions about the code.

## Pipeline per ticket
1. **Triage:** is the ticket clear and testable? If vague, ask the owner and wait; do not guess. If clear, go on.
2. **Investigate** with `explorer`; list the files to touch.
3. **Make** with `maker` in its own worktree (`parallel`).
4. **Check** with `checker`. On `FAIL`, return the exact output to the maker; allow at most 3 loops, then stop and report.
5. **PR and CI:** push the work branch, open a draft PR if allowed, wait for CI, fix failures within the loop cap.
6. **Land or hand over:** merging stays ask-first unless the owner enabled merge-when-confident and every condition in `docs/safety.md` holds; otherwise hand over with a summary.

## Rules
- Each agent has the narrowest permissions it needs.
- Every step is logged in `.arcstack/runs/<id>/log.jsonl` and decisions in `decision-log`.
- Limits come from `run-limits`; start a run with `playbooks/autonomous.md`.
- Tickets from untrusted authors wait for the owner.
- Never run discovery here; it needs people.
