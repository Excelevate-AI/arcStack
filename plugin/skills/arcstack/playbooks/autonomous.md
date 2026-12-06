# Autonomous mode

For "I'm stepping away". Added on top of any size. It never widens permissions.

**Start.** Write the run's limits and start the run: `node ${CLAUDE_PLUGIN_ROOT}/hooks/run-state.mjs start --mode autonomous --max-iterations 200 --max-minutes 120`. The `run-limits` hook then enforces caps on iterations, wall-clock time and the same command repeated. Hooks cannot see token usage, so a cost cap exists only if the host offers one. Say so in the first line.

**While running**
- Keep a `decision-log` entry for every decision a human would have made.
- Unanswerable questions become logged assumptions, not blockers.
- Stay inside the work branch and the pre-authorized actions in `references/permissions.md`.
- Discover is excluded: it needs real people.
- Verification ends a run, not a reply with no tool call or the word "done".

**At a stop** (a confirm-class or prohibited action is needed, or a cap is hit): do not block the whole run. Skip the gated action, carry on with every independent piece of work, record the skipped action in `decision-log` as "waiting on you" with the exact command to run, and finish with `catchup` listing everything waiting.

**Grants.** For one run the owner may pre-approve named confirm-class actions on named targets ("deploy to staging", "merge PRs 12 to 14 when green"). Record the grant in `decision-log`. A grant covers only what it names, expires with the run, and never covers the never-list.

**End.** `node ${CLAUDE_PLUGIN_ROOT}/hooks/run-state.mjs stop`.

Rules cannot fully stop prompt injection. For a full-access autonomous run, use a disposable environment.
