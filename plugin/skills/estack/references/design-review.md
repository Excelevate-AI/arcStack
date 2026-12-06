# Design-review package

First half of the Product plan gate; the plan is the second half. `plan` may start only when the package is complete.

1. Problem and environment: who it is for, where it runs, what it must not do.
2. Who decides what: for each decision, exactly one owner (the model, ordinary code, a human, or an independent checker).
3. The user's flows, step by step, including the unhappy ones.
4. Architecture and sequence diagrams (Mermaid is fine).
5. State machines and the data schema.
6. Component and interface contracts.
7. Permissions and the threat model.
8. Execution and isolation boundaries.
9. Failure and recovery: what breaks, how it is noticed, how it heals.
10. Verification plan: how each requirement will be proven.
11. Technology choices, recorded last, each justified against items 1 to 10 with its trade-offs.

Answer each at three levels: what it does, how it is organised, what happens when it fails.
