---
name: accessibility
description: Make and check UI usable by keyboard and assistive tech: semantics, focus, names, contrast, announcements, to WCAG 2.2 AA. Use when building or reviewing user interfaces.
metadata:
  stage: verify
  tier: feature
---
# Accessibility

Accessible by default, verified not assumed. The full checklist is `${CLAUDE_PLUGIN_ROOT}/references/accessibility-checklist.md`.

1. **Semantics first:** use native elements (`button`, `a`, `label`, `input`, `nav`, `main`). Add ARIA only where no native element fits.
2. **Keyboard:** every control reachable and operable; logical tab order; visible focus; no traps; Escape closes overlays and returns focus.
3. **Names and labels:** every control, image and icon button has an accessible name; form fields have visible labels; errors are linked and announced.
4. **Contrast and colour:** at least 4.5:1 text, 3:1 large text and UI parts; never colour alone.
5. **Structure:** one `h1`, an ordered outline, landmarks, language set.
6. **Dynamics:** announce toasts and async results (live regions); manage focus on route changes and dialogs.
7. **Motion and zoom:** honour reduced motion; layout works at 200% zoom.
8. **Test:** keyboard-only pass, an automated scan, and where possible a screen-reader pass on the main journey. For a thorough review, use the `accessibility-auditor` agent.

Report each issue with the element, the rule, and the fix.
