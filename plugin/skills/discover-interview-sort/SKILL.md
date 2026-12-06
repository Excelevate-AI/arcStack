---
name: discover-interview-sort
description: Sort interview notes into themes, counts and surprises without leaving out the awkward ones. Use after interviews, before drawing conclusions.
disable-model-invocation: true
metadata:
  stage: discover
  tier: product
---
# Sort the interviews

1. Read every note file in `.arcstack/discover/interviews/`. Do not skim.
2. **Extract atoms:** one observation per line, tagged with the interviewee id, as quote or paraphrase.
3. **Group into themes** bottom-up (do not start from the hypotheses). Name each theme in the interviewees' terms.
4. **Count honestly:** "5 of 7 described X unprompted", and separate unprompted from prompted.
5. **Surprises and contradictions:** list what the frame did not predict and who disagreed. These matter most.
6. **Map to hypotheses:** each is supported, contradicted, or untested, with the evidence ids.
7. Write `docs/arcstack/discover/themes.md` containing only synthesised findings and anonymised ids. Raw notes stay git-ignored.

Never smooth over a contradiction, and never count a polite compliment as demand.
