---
name: unslop
description: Strip filler, over-engineering and boilerplate from agent-written code and prose: needless wrappers, defensive clutter, restating comments, padded text. Use when output feels bloated or generic.
disable-model-invocation: true
metadata:
  stage: review
  tier: opt
---
# Unslop

Agents over-produce. Cut it back to what is needed.

## Code
- Duplicate helpers that exist already; use the existing one.
- Wrappers that only forward; error handling for cases that cannot occur; try/catch that swallows.
- Type casts and `any` instead of proper types.
- Options, flags and layers with a single use.
- Training-data API use instead of the current docs.
- Comments that restate the code (see `no-comments`).
## Prose
- Openers like "It is important to note", closers that repeat the body, hedging stacks, lists where a sentence would do, adjectives with no content.

## Process
1. Read the diff or text; mark each slop item with the line.
2. Delete or replace; do not add new things.
3. Run tests after code changes; re-read prose aloud.
4. Report what was removed, and the before and after size.

Never remove behaviour. If unsure whether something is needed, ask what breaks without it.
