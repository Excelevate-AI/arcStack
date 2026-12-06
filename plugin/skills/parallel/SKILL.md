---
name: parallel
description: Run independent work in parallel with one worktree and one writer per file, or compete several attempts and pick the best. Use when tickets do not depend on each other or when comparing approaches.
disable-model-invocation: true
metadata:
  stage: build
  tier: opt
---
# Parallel

Parallel work is only safe when state is separated first (principle 20).

## Fan out (independent tickets)
1. Confirm independence: no shared files, no ordering. If two tickets touch the same file, serialise them.
2. **One worktree per worker**, started from the remote base branch: `bash ${CLAUDE_SKILL_DIR}/scripts/worktree-bootstrap.sh <branch>`. It installs dependencies, copies env files only after confirming they are git-ignored, and runs the recipe's doctor.
3. Give each worker one ticket, its acceptance check, and the narrowest permissions it needs; sub-agents never get more than you have. Use the `worker` agent.
4. Each worker reports evidence. Merge the results one at a time, running the full checks after each.

## Arena (compare approaches)
1. Same task and brief to 2 or 3 workers, each in its own worktree, each with a different constraint (simplest, fastest, most testable).
2. Compare diffs against the same acceptance checks and a rubric; pick one, or combine parts, and record why.
3. Delete the losers' worktrees.

## Rules
- A shared file has exactly one writer.
- Clean up: remove worktrees when done (`git worktree remove`); each can hold gigabytes.
- Do not fan out more than you can review.
