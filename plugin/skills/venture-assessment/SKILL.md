---
name: venture-assessment
description: Score a business idea across problem, market, solution, economics, team fit and risk, with an honest verdict. Use when the owner asks whether an idea is a viable venture.
disable-model-invocation: true
metadata:
  stage: discover
  tier: opt
---
# Venture assessment

Score each area 1 to 5 with one line of evidence. A score without evidence is a 1.

| Area | Questions |
|---|---|
| Problem | Is it frequent, painful and costly? Who says so? |
| Market | How many people have it, and can they be reached cheaply? |
| Solution | Is it clearly better than the current workaround? Can it be built in the time and budget? |
| Economics | Price, cost to serve, cost to acquire, payback. Do the numbers work at realistic volume? |
| Advantage | What stops a copy? (data, distribution, speed, brand, regulation) |
| Team fit | Does the owner have the skills, time and appetite? |
| Risk | Legal, platform, technical, timing. What kills it? |

Output the table, the three largest unknowns, the single experiment to run next, and a verdict: **pursue**, **test first**, **reshape**, or **stop**. State your confidence and what would change it. Do not flatter. Save to `docs/arcstack/discover/venture.md`.
