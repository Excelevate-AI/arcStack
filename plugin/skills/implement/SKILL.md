---
name: implement
description: Execute the tickets of an approved plan one at a time, each test-first with its acceptance check, updating ticket status as it goes. Use after the plan is approved.
disable-model-invocation: true
metadata:
  stage: build
  tier: product
---
# Implement

Run the plan; do not redesign it.

1. Read the ticket list in `docs/arcstack/<topic>/tickets/` (or the tracker). Pick the first ticket whose `blocked_by` are all `done`.
2. Set it `in-progress`. Read its `built_from` spec sections and the code it touches.
3. Implement test-first (`tdd`) in small slices (`build-incrementally`) on the work branch.
4. Run the ticket's **acceptance check** exactly as written and capture the output.
5. Set the ticket `done` only if the check passes. Add the evidence to the ticket.
6. Commit; push the work branch; continue with the next ticket.

## Stop and report instead of improvising when
- the ticket is wrong, ambiguous or conflicts with the spec,
- the acceptance check cannot be run,
- you need a decision from the ask-first list,
- the same check fails three times for the same reason.

For independent tickets, use `parallel`. For a fully agent-run build, use `factory`. Update `plan.md` if reality changed the order.
