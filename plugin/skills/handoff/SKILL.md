---
name: handoff
description: Write a handoff so a fresh session or person can continue exactly where work stopped, with the brief, state, decisions and next steps. Use when pausing, switching sessions or passing work on.
disable-model-invocation: true
metadata:
  stage: learn
  tier: any
---
# Handoff

Write for someone with no memory of this session.

Save to `docs/arcstack/<topic>/handoff.md` (or `.arcstack/handoff.md` if it should not be committed):

1. **Brief:** goal, constraints, definition of done.
2. **State:** branch, last commit, what is finished and verified, what is in progress, what is untouched. Include the command that shows the current status.
3. **Decisions made** and why, and assumptions still provisional.
4. **What is waiting on the owner,** each with the exact command or question.
5. **Next steps:** the first three, in order, with the first command to run.
6. **Traps:** things that failed, flaky tests, files not to touch, environment quirks.
7. **Where to look:** links to the spec, plan, tickets and logs.

Before ending a run, check that actions with lasting effect (commit, push, migration, ticket) are recorded so the next session does not repeat them. Keep it to one page. Then tell the owner the one line to start the next session with.
