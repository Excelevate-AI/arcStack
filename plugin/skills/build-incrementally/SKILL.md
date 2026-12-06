---
name: build-incrementally
description: Build in thin vertical slices that each work, are tested and committed before the next. Use when a change touches more than one file or is too large to land in a single step.
metadata:
  stage: build
  tier: spike
---
# Build incrementally

Always have a working system; grow it in small steps.

1. **Pick the thinnest slice** that touches every layer it needs and can be demonstrated.
2. **Implement it** (with `tdd` for logic). Keep the change under about 100 lines where you can; split anything bigger.
3. **Run the checks:** the recipe's `check` command (lint, types, tests) and, for UI, load the page.
4. **Commit** with a message that says what works now. Work on a branch, never the default.
5. **Pick the next slice.** If you find unrelated problems, note them in a list; do not fix them now.
6. If a step goes wrong, **revert to the last commit** and take a smaller step. Do not pile fixes on a broken base.

## Rules
- Subtract before adding: delete what the change makes redundant, in its own commit.
- Keep a scratch list of follow-ups; scope creep is the main way slices get large.
- Never leave the build red between commits.
- Each slice ends with evidence it works.

## Done when
The feature works end to end, every slice is committed, and the follow-up list is handed to the owner.
