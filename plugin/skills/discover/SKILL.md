---
name: discover
description: Guided discovery of whether a problem is worth solving and for whom: find problems, frame one, plan and sort interviews, check evidence, stress-test. Use when starting a new product or validating an idea with real people.
disable-model-invocation: true
metadata:
  stage: discover
  tier: product
---
# Discover

Decide whether something is worth building before building it. This is a conversation with the owner and with real people, never run autonomously.

## The sequence
1. `discover-find-problems`: gather candidate problems from the owner's world.
2. `discover-frame`: pick one and state it as a problem, a person, and a cost.
3. `discover-interview-plan`: write a plan for talking to real people.
4. (The owner holds the interviews.)
5. `discover-interview-sort`: sort what they said into themes.
6. `discover-evidence`: check every claim against the notes.
7. `discover-stress-test`: attack the conclusion.
8. Decide: build, change, or stop. Optionally `venture-assessment`, `smoke-test`, `pricing-strategy`.

Each step is a separate skill. Read the one for the current step, finish it, then move on; tell the user to run `/arcstack:<name>` for the next if they want to drive. Keep raw interview notes git-ignored (`.arcstack/discover/`); commit only synthesised findings under `docs/arcstack/discover/`.

## Rules (shared by the whole family)
- **No evidence, no claim.** Every finding points to a quote or a number from a named source.
- **Quotes are verbatim.** Check them with `node ${CLAUDE_PLUGIN_ROOT}/skills/discover-evidence/scripts/check-quotes.mjs`.
- **Separate what people said from what you infer.** Label each.
- **Past behaviour beats stated intent.** "Would you use it?" is weak; "what did you do last time?" is strong.
- **You are not allowed to invent users, interviews or numbers.** If there are none, say so and plan how to get them.
- Be ready to recommend stopping. A clear "do not build this" is a good outcome.

## Done when
The owner has a one-page decision (`docs/arcstack/discover/decision.md`): the problem, who has it, the evidence, the strongest objection, and the call.
