---
name: architect
description: Design module boundaries and interfaces before code: deep modules with simple interfaces, options compared, ADR recorded. Use when adding a subsystem, splitting or merging modules, or changing structure.
metadata:
  stage: design
  tier: feature
---
# Architect

Shape the code before writing it.

## Process
1. **Understand the force:** the requirement, the constraints, the existing structure. Read the code; draw what exists now (Mermaid).
2. **Design it twice.** Produce at least two materially different designs, then a third that borrows from both. Include the "change nothing" option.
3. **Prefer deep modules:** a small, simple interface hiding a lot of behaviour. Shallow modules (big interface, little inside) add reading cost.
4. **Draw boundaries where change happens:** things that change together live together; the interface is the part that must not change.
5. **Decide each ownership:** every decision belongs to exactly one of the model, ordinary code, a human, or an independent checker.
6. **Describe at three levels:** what it does, how it is organised, what happens when it fails.
7. **Compare designs** in a table (simplicity, testability, change cost, risk) and pick one.
8. **Record** the decision as an ADR in `docs/adr/` with the options that lost and why.

## Rules
- Start from the caller's experience: write the usage example first.
- Name modules in the domain's words (`GLOSSARY.md`).
- Do not design for imagined futures; design for the next real change.

## Red flags
| Excuse | Reality |
|---|---|
| "We can refactor later" | Boundaries set early are the expensive ones to move. |
| "One more option on the function" | That is the shallow-module smell; split or deepen. |
