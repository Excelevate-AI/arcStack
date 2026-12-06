---
name: discover-evidence
description: Check every claim in a discovery write-up against its sources and flag unsupported quotes, numbers and leaps. Use before sharing or acting on discovery findings.
disable-model-invocation: true
metadata:
  stage: discover
  tier: product
---
# Check the evidence

1. List every claim in the write-up (themes, frame, decision).
2. For each, find the source: an interview id and quote, a document, or a number with its origin. Mark each claim **supported**, **partly supported**, **inference** (label it as such) or **unsupported**.
3. **Verify quotes mechanically:** `node ${CLAUDE_SKILL_DIR}/scripts/check-quotes.mjs <write-up.md> <notes-dir>`. It fails for any quoted passage that does not appear verbatim in the notes.
4. Check numbers against their source and recompute any that were calculated.
5. Check for these leaps: one person generalised to "users", intent taken as behaviour, a compliment taken as demand, survivor bias, leading questions.
6. Rewrite or remove every unsupported claim. Keep an `evidence.md` table: claim, status, source.

A finding with no source is deleted, not softened.
