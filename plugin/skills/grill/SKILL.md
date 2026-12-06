---
name: grill
description: Interview the owner one question at a time to reach a shared, written understanding before building, with an exit that compiles the answers into a brief. Use when a request is ambiguous or high-stakes.
disable-model-invocation: true
metadata:
  stage: align
  tier: feature
---
# Grill

Find out what the owner means, and why, before anything is built. Ask like a sharp colleague, not a form.

## Rules
- **One question at a time**, each built on the last answer or on something you found in the code. Say why you are asking ("this decides whether we need a migration").
- **Look first.** Never ask what the repo, docs or earlier answers already settle. Read the code the request touches before the first question.
- **Open before closed.** Until you know *why*, ask open questions. Then offer concrete options with trade-offs and your pick.
- Each question opens with a concrete situation ("two people edit the same row at once; who wins?") and the answer is a decision plus its reason.
- Scale to size: Product asks most, Feature asks only about what changes the design, Spike asks at most one.

## Structured mode (Product, or when stakes are high)
1. **Frame** the question in a sentence.
2. **Knowns, Unknowns, Assumptions.** List each; mark assumptions provisional.
3. **Converse.** For the biggest unknown, optionally get a second opinion from a fresh sub-agent or another model and compare where they agree and differ.
4. **Resolve** each unknown into a decision with a reason, or park it with an owner.
5. **Commit** the results to the decision log or `docs/arcstack/<topic>/spec.md`.
Answer at three levels: what it does, how it is organised, what happens when it fails.

## Play back
Every few answers, say the shape back in 150 words and ask what is wrong or missing. Anything you filled in yourself is labelled "my proposal".

## Compile exit
When enough is clear, write the brief: **goal, constraints, definition of done**, plus open assumptions. Offer to hand it to a fresh session with `/arcstack:handoff` so implementation starts with clean context.

## Done when
The owner has said the playback is right, and the brief is written down.
