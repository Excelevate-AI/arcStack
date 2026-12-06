---
name: frontend-ui
description: Build production-quality UI: component structure, state, a design system, responsive and accessible by default, with visual verification. Use when building or changing screens, components or styling.
metadata:
  stage: build
  tier: feature
---
# Frontend UI

## Before coding
- **Collect references:** screenshots, existing components, the design system (`docs/arcstack/context/design.md`). Do not invent a style when one exists.
- For new UI with no system, **set the design system first** (colours, type, spacing, radii, states) in a file and reuse it.
- For visual work, make **four or five variants** and lock one; do not average them.

## Building
1. Compose from owned, accessible components; customise through variants, not by reaching inside.
2. Keep state close to where it is used; derive instead of syncing. Server state belongs in a data layer, not copied into component state.
3. Handle every state: loading, empty, error, partial, success, disabled.
4. Responsive from the start (mobile first); no fixed widths for text.
5. Accessible by default: native elements, labels, focus, contrast (`${CLAUDE_PLUGIN_ROOT}/references/accessibility-checklist.md`).
6. Performance: avoid needless renders, lazy load heavy routes, size images.

## Verifying
- Run it and look: use `browser-testing` to load the page, check the console, and take screenshots at mobile and desktop widths.
- Test behaviour with the framework's testing library, by role and label, not by class or markup.
- If sign-in blocks you, use a verified test account from a git-ignored env file; never put credentials in a brief or the PRD.

Taste remains the owner's call: show the screenshots and iterate with them. No time limit for visual polish.
