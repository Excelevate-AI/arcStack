---
name: wizard
description: Turn a multi-step manual procedure into a guided, resumable, one-question-at-a-time walkthrough with validation at each step. Use when walking a user through setup, configuration or a long checklist.
metadata:
  stage: ship
  tier: opt
---
# Wizard

Guide someone through a long procedure without overwhelming them.

1. **Map the procedure:** list the steps, what each needs, what each produces, and which can be skipped.
2. **Check the state first:** detect what is already done and skip it.
3. **One step at a time:** say what the step is for, give the exact action (a command or a click path), say what success looks like, then wait.
4. **Validate each step** before moving on: run the check, read the result, and say if it failed and why.
5. **Offer a default** for each choice, and the reason.
6. **Save progress** to a small file (`.arcstack/wizard/<name>.json`) so it can resume after a break.
7. **Handle failure:** a plain explanation, the fix, and how to retry that step only.
8. **Finish** with a summary of what was done, what was skipped, and what to do next.

Never run an ask-first action without confirmation; never ask for a secret in chat.
