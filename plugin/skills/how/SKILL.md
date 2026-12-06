---
name: how
description: Explain how a piece of code, system or flow actually works, from the code itself, with a diagram and file references. Use when the user asks "how does X work?". Read-only.
disable-model-invocation: true
metadata:
  stage: align
  tier: any
---
# How it works

Read-only. Do not change files unless asked to save the explanation.

1. **Find the entry points** (route, command, event, exported function) for the thing asked about.
2. **Trace** the path from entry to effect, reading the real code, not guessing. Follow calls across files until the data reaches its end.
3. **Explain at three levels:** one paragraph on what it does; a numbered walk-through of how it is organised, each step with `file:line`; what happens when it fails or when inputs are odd.
4. **Draw it:** a short Mermaid sequence or flow diagram.
5. **Name what is surprising,** and what you could not determine.
6. If a claim comes from a comment or doc rather than the code, say so.

Do not describe what the code is supposed to do; describe what it does.
