---
name: no-prose
description: Tighten agent-facing and technical text: shorter, concrete, one idea per sentence, no filler. Use when instructions, skills, docs or prompts are long-winded or unclear.
disable-model-invocation: true
metadata:
  stage: review
  tier: opt
---
# No prose

Fewer words, same meaning, easier to follow.

1. **Cut** filler (very, really, basically, in order to), repeated ideas, and background the reader already has.
2. **Prefer** imperative verbs ("Run the tests") and concrete nouns over abstractions.
3. **One idea per sentence;** short paragraphs; lists for steps and tables for comparisons.
4. **Show, do not tell:** one example beats three sentences of rules.
5. **Lead with the point;** put detail one link away.
6. **Keep numbers, names and conditions exactly;** never cut a constraint to save words.
7. **Compare** meaning before and after; if anything changed, restore it.

For agent instructions, remove anything the model already does by default and keep only what it gets wrong.
