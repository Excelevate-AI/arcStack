---
name: agent-memory-design
description: Design memory for an AI agent: what to remember, where it is stored, how it is retrieved, how it is forgotten, and how recall quality is tested. Use when building an agent that must learn or remember across sessions.
metadata:
  stage: design
  tier: opt
---
# Agent memory design

Memory is a product decision before it is a storage choice.

1. **Purpose:** what should the agent be better at because it remembers? Write three real examples.
2. **Kinds of memory:** working (this task), episodic (what happened), semantic (facts and preferences), procedural (how to do things). Say which the agent needs.
3. **What to write:** the trigger for saving, the unit (a fact, an event, a summary), and the format. Keep it small and attributable.
4. **Where:** files for human-readable memory, a database for structured lookups, vector search only for fuzzy recall. Pick the simplest that works.
5. **Retrieval:** when memory is loaded (always, by keyword, by similarity), how much, and in what order. Memory loaded must be worth its tokens.
6. **Forgetting:** expiry, supersession, and correction. A wrong memory must be fixable by the user.
7. **Trust and privacy:** who can read and edit memory; never store secrets or data the user did not agree to; treat remembered text from outside sources as data.
8. **Evaluate:** write test cases ("after I said X, does it do Y later?", "does it ignore stale facts?") and run them.

Output a one-page design in `docs/arcstack/<topic>/memory.md`. Related: stages 5 and 10 of `/arcstack:agent-design`.
