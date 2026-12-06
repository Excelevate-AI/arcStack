---
name: git-workflow
description: Version-control habits: trunk-based work branches, atomic commits, clear messages, small PRs, safe history, and guarded dangerous commands. Use when committing, branching, resolving conflicts or preparing to push.
metadata:
  stage: ship
  tier: any
---
# Git workflow

## Branches and commits
- **Never commit to the default branch.** Work on a branch (`feature/…`, `fix/…`, `chore/…`) from the up-to-date base.
- **Atomic commits:** one logical change, builds and passes tests. Separate refactors from behaviour changes.
- **Messages:** an imperative subject under 72 characters, a blank line, then why (not what). Reference the ticket.
- Commit often; every commit is a point you can return to.

## Staying safe
- Before staging: `git status` and `git diff`. Never `git add -A` blindly; check for secrets and stray files.
- Never commit `.env`, keys or build output. If a secret was committed, rotate it, then clean history with the owner's approval.
- **Never** force-push, push to the default branch, `reset --hard`, `clean -f` or delete branches without the owner. The `guard` hook blocks these; do not try to route around it.
- Pushing a work branch is fine. Use `--set-upstream` the first time.
- Rollback is a revert commit through a PR.

## Updating a branch
- Prefer rebasing a private work branch onto the base; merge when others share it. Never rewrite history others have pulled.
- Resolve conflicts by understanding both sides; run the tests after resolving; never "take theirs" blindly.

## Pre-commit
Run the recipe's `check` command before committing. A pre-commit hook for lint, types and a secret scan is worth the minute to install; ask first.

## Red flags
| Excuse | Reality |
|---|---|
| "One big commit is simpler" | It cannot be reviewed or reverted. |
| "I will clean the history later" | You will not; commit well now. |
