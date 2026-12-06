---
name: spec
description: Write a specification (objectives, scope, structure, code style, testing, boundaries) before any code, reviewed and approved by the owner. Use when starting a product or a change big enough to need agreement.
disable-model-invocation: true
metadata:
  stage: define
  tier: product
---
# Spec

Write what will be built, before building it. The spec is the contract the plan and tests come from.

## Process
1. Read the brief, the context docs and the code it touches. Run `/arcstack:grill` first if the goal is unclear.
2. Write `docs/arcstack/<topic>/spec.md` with `built_from` frontmatter (see `references/artifacts.md`) and these sections:
   - **Objective:** the problem, the person, the success measures.
   - **Users and flows:** step by step, including failures.
   - **Scope:** in, out, and later.
   - **Structure:** modules, data, interfaces at the level of what and why.
   - **Behaviour:** acceptance criteria as testable statements ("given... when... then...").
   - **Non-functional:** performance, security, accessibility, reliability targets with numbers.
   - **Code style and conventions** from `conventions.md`.
   - **Testing strategy:** what will be tested how.
   - **Boundaries:** *always* do, *ask first*, *never* do.
   - **Assumptions** (provisional) and **open questions**, each with an owner.
3. Every decision has one owner: the model, ordinary code, a human, or an independent checker.
4. Record technology choices last, with trade-offs.
5. Ask the owner to review. Do not proceed to `plan` until they approve; set `status: approved`.

## Rules
- Reframe vague requirements into testable success criteria.
- Surface assumptions before writing them in.
- A spec describes outcomes, not implementation steps.

## Red flags
| Excuse | Reality |
|---|---|
| "It is obvious, skip the spec" | Obvious to you; the agent builds from what is written. |
| "We will refine it in code" | Then the spec is fiction. Update it when the code teaches something. |
