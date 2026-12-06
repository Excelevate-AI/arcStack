# arcStack

**One flow for every software job, from a throwaway spike to a production system.**

arcStack is a plugin for Claude Code that gives a coding agent a single, consistent way to work. You say what you want. The router decides what kind of job it is and how big, says so in one line, and runs the right skills in order: discover, align, define, design, build, verify, review, ship, learn. It adds a safety layer so the agent can work fast on reversible things and has to stop and ask on the irreversible ones.

It is for anyone building software with an agent: solo developers, teams, and people turning an idea into a product.

## What you get

| | |
|---|---|
| **A router** | `/arcstack` picks the job (build, fix, restructure, improve, understand, review, ship, decide, resume, document, tune) and the size (Spike, Feature, Product), writes a three-part brief, and runs one stage at a time. |
| **77 skills** | Discovery, alignment, specs, design, test-driven building, debugging, verification, review, shipping and retrospectives. See [docs/skills.md](docs/skills.md). Only 29 can fire on their own; the other 48 cost nothing until called. |
| **A safety layer** | A `guard` hook that blocks the dangerous actions and asks before the risky ones, and `run-limits` that cap long unattended runs. |
| **Review agents** | Independent, read-only reviewers for code, tests, security, performance, accessibility and comments, plus a worker, planner, maker and checker. |
| **Checklists** | Definition of done, testing, security, performance, accessibility and observability. |
| **Checks you can run** | Validators, a routing eval, hook tests, and a small fixture for the "fix a failing test" scenario. |

## Install

```text
/plugin marketplace add Excelevate-AI/arcStack
/plugin install arcstack@arcstack
```

Or try it from a local clone without installing:

```bash
claude --plugin-dir ./plugin
```

If the repository is private, the machine needs Git credentials that can read it. Node.js 18 or later is needed for the hooks.

## The first ten minutes

1. Install the plugin.
2. Run `/arcstack:setup`. It checks your environment, asks a few questions with defaults, and proposes a short `AGENTS.md`, a recipe of your project's commands, and context docs. It never overwrites files you edited.
3. Try something throwaway: `/arcstack spike a script that renders this CSV as a chart`. Note the one-line statement the router prints and the five-line report at the end.
4. Use it on a real task: `/arcstack add CSV export to the reports page`.
5. `/arcstack help` lists everything. `/arcstack off` turns the router off and leaves every skill usable by name.

## How it works

```
DISCOVER → ALIGN → DEFINE → DESIGN → BUILD → VERIFY → REVIEW → SHIP → LEARN
```

The router makes two choices and says both in one line:

```
arcstack → Fix, Feature-size. Goal: make test_refund_rounding pass. Constraints: do not edit tests.
Done when: the full suite passes and the output is shown. I'll reproduce the failure first.
```

- **Spike**: a proof of concept. Smallest check that proves it, then throw it away or promote it.
- **Feature**: a change in a real codebase. Tests first, small slices, review.
- **Product**: new or high-stakes work. Discovery, spec, design review, a plan, **two human gates** (plan approval, release approval), full verification.
- **Autonomous** is a mode you add to any size when you step away: caps, a decision log, and a list of what is waiting on you.

The agent saying "done" is never evidence. Done is declared by an independent check such as an exit code, with the real output shown. Read [docs/flow.md](docs/flow.md) for the full picture.

## Safety in one screen

| Automatic | Ask first | Never |
|---|---|---|
| Edit workspace files, commit on a work branch, push that branch, run the project's own checks, open a draft PR when allowed | Merge, deploy, delete outside the working tree, spend money, message people, run unpinned packages | Push to the default branch, force-push, read secrets, `curl \| sh`, `sudo`, publish packages, destroy infrastructure |

Hooks are a backstop, not a sandbox. For full-access unattended runs, use a disposable environment. Details: [docs/safety.md](docs/safety.md).

## Repository layout

```
plugin/        what installs: skills, agents, commands, hooks, references
scripts/       validators and the routing eval (Node, no dependencies)
tests/         unit tests for the hooks and validators
evals/         routing cases and the golden fix scenario
docs/          flow, safety, install, hooks, writing a skill, skill catalogue
```

## Develop

```bash
node scripts/check.mjs      # all validators, the routing eval, the catalogue and the secret scan
node --test tests/*.test.mjs          # unit tests
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/writing-a-skill.md](docs/writing-a-skill.md).

## Licence

MIT. See [LICENSE](LICENSE).
