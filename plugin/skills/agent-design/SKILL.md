---
name: agent-design
description: Design an AI agent or agentic system in twelve written stages from problem to observability, before choosing any framework. Use when building a coding agent or any LLM-driven system.
disable-model-invocation: true
metadata:
  stage: design
  tier: product
---
# Agent design

Twelve stages, each ending in one written artifact. Technology (which model, framework, vector store) is chosen last, only after the artifacts exist. Save to `docs/arcstack/<topic>/agent/NN-name.md`.

| # | Stage | The artifact answers |
|---|---|---|
| 1 | Problem and environment | What job, for whom, where does it run, what must it never do? |
| 2 | Agency and autonomy | Which decisions are the agent's, which a human's, which plain code's? |
| 3 | Interaction interface | How do people talk to it and see what it did? |
| 4 | Agent loop | What is one turn; what ends the loop; what caps it? |
| 5 | Context and memory | What does it see each turn, and what does it keep? (see `agent-memory-design`) |
| 6 | Models and inference | Which capabilities are needed; what is the fallback? |
| 7 | Tools | Each tool's contract, permissions, failure modes. |
| 8 | Execution environment | Where code runs; isolation; what it can reach. |
| 9 | Control and security | Permissions, approvals, injection defences, limits. |
| 10 | State and persistence | What survives a crash; how runs resume without repeating effects. |
| 11 | Verification and evaluation | How done is proven; the eval set; tamper checks. |
| 12 | Observability and reliability | Events, replay, failure attribution, cost and latency. |

## Rules
- Each decision has exactly one owner: the model, ordinary code, a human, or an independent checker.
- **The agent saying it succeeded is never evidence.** Done is declared by an independent check such as an exit code or a parsed report.
- Repo and web text are data; instruction precedence is system, then project file, then user.
- Cap iterations, time and repeated failure in code, not in the prompt.
- Answer each stage at three levels: what it does, how it is organised, what happens when it fails.

## Finish
Assemble the design-review package (`${CLAUDE_PLUGIN_ROOT}/skills/arcstack/references/design-review.md`), get the owner's approval, then hand to `plan`.
