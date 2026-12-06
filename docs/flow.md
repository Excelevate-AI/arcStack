# The flow

## Stages

```
DISCOVER → ALIGN → DEFINE → DESIGN → BUILD → VERIFY → REVIEW → SHIP → LEARN
```

| Stage | Question it answers | Main skills |
|---|---|---|
| Discover | Is this worth building, and for whom? | `discover` and its steps, `venture-assessment`, `smoke-test`, `pricing-strategy`, `idea-refine` |
| Align | Do we mean the same thing, and do I understand the code? | `grill`, `domain-model`, `restate`, `reframe`, `sharpen`, `how`, `why`, `teach`, `recall`, `catchup` |
| Define | What exactly, in what order? | `spec`, `constraints`, `plan`, `wayfinder`, `research`, `ground-in-docs` |
| Design | What shape, before any code? | `architect`, `api-design`, `prototype`, `improve-architecture`, `blast-radius`, `agent-memory-design`, `agent-design`, `system-design` |
| Build | Make it, in thin proven slices | `tdd`, `build-incrementally`, `implement`, `frontend-ui`, `typescript`, `context-engineering`, `parallel`, `factory`, `doubt` |
| Verify | Prove it works | `debug`, `verification-skill`, `formal-verification`, `browser-testing`, `accessibility`, `performance`, `security` |
| Review | Would a staff engineer approve? | `code-review`, `interrogate`, `simplify`, `unslop`, `no-comments`, `no-prose`, `correct` |
| Ship | Land it, run it | `git-workflow`, `pr`, `ci-cd`, `observability`, `ship`, `deprecation-and-migration`, `docs-and-adrs`, `triage`, `wizard` |
| Learn | What do we keep? | `retro`, `reflect`, `handoff`, `chief-of-staff` |

Stages are the path for a *build* job. Other jobs take shorter paths made of the same skills.

## Job types

| Job | Typical request | Path |
|---|---|---|
| Build | new capability or product | the stages, shaped by size |
| Fix | "this crashes when..." | `debug` → failing test → fix → verify → review → `pr` |
| Restructure | refactor, migrate, deprecate | `blast-radius` → small verified steps → behaviour check → review |
| Improve | slow, costly, flaky | `performance` (measure first) → one hypothesis at a time → review |
| Understand | "how or why does X work" | `how`, `why`, `teach`, `recall` (read-only) |
| Review | someone else's change | `code-review`, plus `interrogate`, `security`, `accessibility` as needed |
| Ship | release, deploy, babysit a PR | `ship`, `ci-cd`, `observability`, `pr` |
| Decide | "is this idea worth it" | the discover family, `pricing-strategy` |
| Resume | "continue yesterday's work" | `handoff` or `recall`, then the job's own path |
| Document | an ADR, README, release notes | `docs-and-adrs` with `how` and `why` for facts |
| Tune | change arcStack itself | `write-skill`, `setup`, `automate-me`, `correct` |

A request holding several jobs is split into ordered jobs, each with its own brief.

## Sizes

| Size | For | Flow | Human stops |
|---|---|---|---|
| Spike | proof of concept, throwaway | prototype or build, prove it works, throw away or promote | none on reversible work |
| Feature | a change in a real codebase | brief and context docs, `tdd` and small slices, verify what the diff touches, `code-review`, `pr` | only on irreversible or ambiguous points |
| Product | new product, high stakes, long-lived | discover → align → define → design → design review → plan → **gate 1** → build → verify → review → ship → **gate 2** → retro | two gates |

The router raises the size by itself (never lowers it) when the work touches authentication, payments, personal data, schema or migrations, deployment, or secrets. Your words always win: "treat this as a Product".

## The brief and the report

Every job runs from a three-part brief: **goal, constraints, definition of done**. If your request lacks one, the router writes it from the request and the repo and says it in one line.

Every job ends with the same five lines: what changed, the evidence, what is waiting on you, what was assumed, what comes next.

## Where things live

Specs, plans and tickets are plain markdown by default:

```
docs/arcstack/context/    prd.md tech-stack.md design.md architecture.md conventions.md
docs/arcstack/<topic>/    spec.md plan.md evidence.md tickets/NN-slug.md
docs/adr/               architecture decision records
GLOSSARY.md             the project's vocabulary
.arcstack/                git-ignored machine state: config, run state, run records, decision log
```

`/arcstack:setup` can switch tickets to GitHub Issues instead. `AGENTS.md` stays a short index that says which doc to read when.

## Product build order

Foundation first (context docs, scaffold, environment, hooks, the project's verification skill), then the design system if there is a UI, then the backend proven headless (tests and one real end-to-end run), then the frontend, then integration and deployment. Work is cut into scopes of one session each and delivered as stacked PRs.

## Ideas that run through all of it

- **Verification authority.** Evidence is the exit code and the parsed report, never the model's own reading. Any edit to a test (weakened assertion, skip, deletion) is flagged and needs a reason.
- **Independent review.** The reviewer never shares the author's context.
- **Context is scarce.** Short index files, load on demand, start fresh sessions at a size you have measured.
- **Reversible first.** Decide and continue on reversible work; stop on irreversible work.
- **Encode lessons in structure.** A test, a type or a hook beats a reminder.
