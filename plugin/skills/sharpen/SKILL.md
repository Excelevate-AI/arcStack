---
name: sharpen
description: Make a vague request, prompt or ticket precise by naming the goal, constraints, examples and done condition. Use when instructions are fuzzy or an agent keeps misreading a task.
disable-model-invocation: true
metadata:
  stage: align
  tier: opt
---
# Sharpen

Turn a loose request into an unambiguous brief.

1. Underline every vague word (fast, clean, better, simple, soon, some) and replace it with a measurable statement or ask for one.
2. Write the three parts: **goal** (the outcome), **constraints** (what must hold, what must not change, what is out of scope), **done when** (a check someone else could run).
3. Add one concrete **example** of input and expected output, and one of what is *not* wanted.
4. Add the **context** a newcomer would need (where the code is, the glossary terms), as links, not copies.
5. Remove everything that does not change what gets built.
6. Show the before and after, and ask the owner to confirm.

Keep it short; a sharper request is rarely a longer one.
