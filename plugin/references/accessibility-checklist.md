# Accessibility checklist

- Use native elements first (button, a, input, label); add ARIA only where no native element fits.
- Every control works by keyboard; tab order follows reading order; focus is visible and never trapped.
- Every image, icon button and input has an accessible name; decorative images are hidden from assistive tech.
- Text contrast at least 4.5:1 (3:1 for large text and UI parts); information is never colour alone.
- Headings form an outline; landmarks mark page regions; the language is set.
- Forms: visible labels, errors linked to fields, errors announced, no placeholder-only labels.
- Dynamic changes (toasts, route changes, loading) are announced; modals move and restore focus.
- Respect reduced-motion and zoom to 200% without loss.
- Test with the keyboard alone and with a screen reader on the main journeys.
