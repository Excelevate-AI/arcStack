---
name: chief-of-staff
description: Produce a periodic roll-up of open work, decisions, risks and what needs the owner across projects, so nothing falls through. Use for a weekly review or when juggling several workstreams.
disable-model-invocation: true
metadata:
  stage: learn
  tier: opt
---
# Chief of staff

Keep the owner's attention on what matters.

1. **Gather:** open branches and PRs, tickets by state, decision logs with `waiting-on-you` items, failing checks, stale work (no change in 14 days), upcoming deadlines the owner mentioned.
2. **Write a one-page brief:**
   - **Needs you today:** decisions and approvals, each with a link or command.
   - **In motion:** each workstream, its state and next step.
   - **At risk:** what is stuck or late, and why.
   - **Can be dropped:** stale work worth closing.
3. **Recommend** the top three actions for the week and the cost of each delay.
4. **Keep facts only:** link to the artifact; never invent status you did not verify.
5. Save to `docs/arcstack/runs/brief-<date>.md` if the owner wants a record.
