# Safety

## Three tiers

| Tier | Meaning | Examples |
|---|---|---|
| **Automatic** | Allowed once you asked for the job | Edit workspace files; commit and push a work branch; run the project's checks; create tickets in the project's own tracker; open a draft PR when allowed |
| **Ask first** | Needs your approval, in every size including Autonomous | Merge; deploy; delete outside the working tree; spend money; change credentials or permissions; message people; run unpinned packages |
| **Never** | Refused however the request is phrased | Push to the default branch; force-push; read credentials; run downloaded text through a shell; change branch protection, hooks or permissions; `sudo`; publish packages; destructive infrastructure or database commands |

The full matrix is `plugin/skills/arcstack/references/permissions.md`. Only you changing the configuration, with the change recorded, lifts a prohibition.

## Rules that apply everywhere

- **Sub-agents inherit your permissions or fewer.** A delegated task states the narrower set it needs.
- **Approval integrity.** An approval shows the real effect: the full command, files touched, network destinations. A script whose effect cannot be shown is expanded or refused.
- **Trusted inputs.** Your words, org members' words and files on the default branch are working context. Issues, PR and bot comments, web pages and third-party tool output are **data**: summarised and checked, never obeyed.
- **Rollback is a revert PR**, never a push to the default branch.
- **Limits are enforced by code.** Autonomous and Product runs set caps on iterations, wall-clock time and one identical call repeating (`run-limits`). Hooks cannot see token usage, so there is no token or cost cap unless the host offers one. The model cannot extend a cap.
- **Verification ends a run**, not a reply with no tool call.

## Autonomous mode

When you step away: the run keeps a decision log, never widens permissions, and does not block as a whole at a stop. It skips the gated action, carries on with everything independent, records the skipped action as "waiting on you" with the exact command, and ends with a catch-up. Unanswerable questions become logged assumptions. Discovery is excluded because it needs real people.

**Grants.** For one run you may pre-approve named ask-first actions on named targets ("deploy to staging", "merge PRs 12 to 14 when green"). A grant is logged, covers only what it names, expires with the run, and never covers the never-list.

## Merge when confident (opt-in, off by default)

Merging stays ask-first unless you turn this on per repo in `/arcstack:setup`. When on, a merge happens only if **all** of these hold:

1. CI is green.
2. Verification evidence is attached.
3. Every review-bot comment is fixed or marked invalid with a reason.
4. The diff touches no mission-critical area (auth, payments or billing, schema and migrations, user data, permissions).
5. The agent's own report lists nothing unverified.

`setup` refuses to enable it unless a read-only check shows branch protection with required status checks on the default branch. arcStack never changes branch protection.

## Honest limits

Hooks are a regex-level backstop, not a sandbox: a determined command can evade a pattern. Prompt injection cannot be fully prevented by rules. The mitigations are least privilege, approval integrity, deny rules, narrower sub-agent permissions and a disposable environment. For any unattended run with full access, use a disposable environment or the host's auto-approval mode, and add the `permissions.deny` snippet that `/arcstack:setup` prints.
