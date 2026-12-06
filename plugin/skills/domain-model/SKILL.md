---
name: domain-model
description: Build and maintain a shared domain language and glossary, challenging fuzzy terms and recording decisions. Use when naming concepts, when terms conflict, or when starting work in an unfamiliar domain.
metadata:
  stage: align
  tier: product
---
# Domain model

Code is easier when its words match the business's words.

1. **Collect terms** from the request, code, tickets and docs. List each with the meaning the source gives it.
2. **Challenge fuzzy and overloaded terms.** "Account" meaning both a login and a billing entity is two terms. Ask the owner which is meant, one at a time.
3. **Define each term** in one sentence, with what it is *not*, in `GLOSSARY.md` at the repo root:
   ```
   **Order**: a customer's confirmed request to buy. Not a cart (unconfirmed) and not an invoice (the bill).
   ```
4. **Draw relationships:** which concept owns, contains or refers to which. A small Mermaid diagram is enough.
5. **Record decisions** that were hard-won as ADRs (`docs/adr/NNNN-title.md`: context, decision, consequences).
6. **Use the terms** in code, tests, tickets and messages from now on. If code uses another word, flag the rename.

Rules: one term per concept everywhere; no synonyms in code; when the language changes, change the glossary first. Keep `GLOSSARY.md` short enough to read in two minutes.
