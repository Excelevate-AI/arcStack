# Feature

A change or small build in a real codebase.

1. **Align**: read the code the change touches. Ask (`grill`) only if something that changes the design is ambiguous.
2. **Define**: the brief plus the project's context docs are usually enough. Write a short plan (`plan`) only when the change spans several areas and the docs do not settle it.
3. **Build**: `tdd` for behaviour, `build-incrementally` for the order. One thin, working, tested slice at a time. Commit each slice on a work branch.
4. **Verify what the diff touches**: browser-testing for UI, accessibility for UI, performance for hot paths, security for auth, input or data.
5. **Review**: `code-review` (including a fresh-context reviewer), then `simplify` on your own diff.
6. **Land**: `pr` writes the description. Open a draft PR only if the owner asked for one.

Human stops: only on irreversible or genuinely ambiguous points.
