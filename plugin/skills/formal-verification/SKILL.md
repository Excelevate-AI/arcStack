---
name: formal-verification
description: Model a state machine or protocol and check properties exhaustively (TLA+ or statecharts) before building concurrency-heavy or critical logic. Use when bugs would be subtle, costly or hard to test.
disable-model-invocation: true
metadata:
  stage: verify
  tier: opt
---
# Formal verification

For logic where example tests cannot cover the interleavings: concurrency, workflows, distributed protocols, money movement.

1. **Decide if it is worth it.** Use for state machines with many states or actors, and invariants that must always hold. Skip for simple CRUD.
2. **Model the states and transitions** in the simplest form: a statechart (states, events, guards, actions) or a TLA+ specification of variables, an initial state and the next-state relation. Model only what matters.
3. **Write the properties:**
   - *Safety:* a bad thing never happens (no negative balance, no double charge, no two owners).
   - *Liveness:* a good thing eventually happens (every request is answered).
4. **Check with a model checker** (TLC for TLA+; a statechart tool). It needs a Java runtime and downloads on first use; say so before running anything and ask first.
5. **Read counterexamples** carefully: each is a real interleaving. Fix the design, not the model.
6. **Map the model to the code:** name each transition in the code, and add tests for the traces the checker found.
7. Save the model and results in `docs/arcstack/<topic>/model/`.

A model proves the design, not the code. Say so.
