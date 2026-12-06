---
name: no-comments
description: Review and remove code comments that restate the code, narrate history or mark ownership, keeping only those that explain why. Use after agent-written code or when comments have gone stale.
disable-model-invocation: true
metadata:
  stage: review
  tier: opt
---
# No comments (that restate code)

A comment earns its place only by saying something the code cannot.

**Keep:** a constraint ("the API caps at 100 per call"), a trade-off ("linear scan: n is under 20"), a surprise ("order matters: the cache clears on read"), a link to a spec or issue, a warning.
**Delete:** what the next line plainly does, change history ("added for the new flow"), author tags, commented-out code, TODOs with no owner or date.
**Replace with a better name** any comment that exists because a name is unclear.

Process: run the `comment-reviewer` agent on the diff; apply its keep, rewrite or delete list; run the tests; report the count removed. Do not touch license headers or generated files.
