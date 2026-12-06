---
name: improve-architecture
description: Find places where shallow or tangled modules hurt change, and propose deepening refactors with a payoff and a safe sequence. Use when the codebase feels hard to change or test.
disable-model-invocation: true
metadata:
  stage: design
  tier: opt
---
# Improve architecture

1. **Map** the modules and their dependencies (Mermaid). Find hot spots: files changed together often (`git log --name-only`), large interfaces, circular dependencies, tests that need heavy mocking.
2. **Name the pain** for each candidate: what it makes slow or risky.
3. **Propose deepenings:** merge shallow modules, hide a decision behind a smaller interface, split a module that does two jobs, or delete one that adds nothing.
4. **Weigh each:** payoff, risk, size, what must be tested first. Order by payoff over cost.
5. **Write the top three** as tickets with a safe sequence (characterisation tests first, small steps, migrate callers then delete).
6. **Present** them with a diagram of before and after, and let the owner choose.

Do not refactor in this skill; it produces the proposal. The refactor runs as a Restructure job.
