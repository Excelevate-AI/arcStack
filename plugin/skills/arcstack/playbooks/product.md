# Product

A new product, or anything high-stakes or long-lived. Two human gates, and nothing is built before the first.

**Foundation (once per project).** Context docs under `docs/arcstack/context/`: `prd.md`, `tech-stack.md`, `design.md`, `architecture.md`, `conventions.md`, plus `GLOSSARY.md` at the root. `/arcstack:setup` scaffolds them. Keep `AGENTS.md` a short index that says which doc to read when.

**Flow**
1. **Discover** (skip if the problem is already validated): `discover`, `venture-assessment`, `smoke-test`, `pricing-strategy`. These need real people; they are never run autonomously.
2. **Align**: `grill`, `domain-model`.
3. **Define**: `spec`, `constraints`. If the work is too big for one session, `wayfinder` cuts it into scopes.
4. **Design**: `architect`, `system-design`, `api-design`, `agent-design` (if building an agent). Assemble the design-review package (`references/design-review.md`).
5. **Plan**: `plan`, checked against the package (every component, permission, state and verification rule in the design appears in the plan; anything extra is justified or removed).
6. **Gate 1: plan approval.** The owner approves package and plan together.
7. **Build** in this order: foundation (scaffold, env, hooks, the project's verification skill), design system if there is a UI, backend proven headless (tests plus one real end-to-end run from the terminal), frontend, integration and deployment. Work in tracer-bullet tickets, each one session in size, with `implement`; use `parallel` for independent tickets, or `factory` for a fully agent-run build. Stacked PRs per scope.
8. **Verify** fully: `verification-skill`, browser-testing, accessibility, performance, security.
9. **Review**: `code-review`, `interrogate`. Human review is risk-based: always for auth, billing, schema and migrations, user data and permissions.
10. **Ship**: `ci-cd`, `observability`, `docs-and-adrs`, `ship`.
11. **Gate 2: release approval.**
12. **Learn**: `retro`.

A stage does not start until the artifacts it is built from exist (see `references/artifacts.md`).
