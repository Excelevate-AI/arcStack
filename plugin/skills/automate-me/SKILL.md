---
name: automate-me
description: Find repeated manual work in how the owner uses their agent and turn it into a skill, script, hook or command. Use when the user says "I keep doing this" or asks what to automate.
disable-model-invocation: true
metadata:
  stage: meta
  tier: opt
---
# Automate me

Turn repetition into structure (principle 03 and 04).

1. **Collect evidence.** Read recent run records in `.arcstack/runs/`, the shell history the owner shares, and their last few sessions' prompts. Look for the same instruction typed three or more times, the same correction made twice, and the same manual command sequence.
2. **Rank** each candidate by frequency times cost per occurrence.
3. **Pick the lightest mechanism that works:** a type or test (strongest) → a script → a hook → a command → a skill → a line in `AGENTS.md` (weakest).
4. **Draft it** for the top one to three. For a skill, follow `write-skill`. Show the draft and what it replaces.
5. **Wire and test** it on a real recent example.
6. **Report** what was automated, what was left, and the saving per week you estimate.

Never install a hook or change settings yourself; present the change for the owner to approve.
