# 23 Test behaviour, not implementation
**Rule:** tests should survive a refactor.
**Apply when:** writing or reviewing tests.
**How:** call the public interface, assert on observable results, mock only at the system boundary, and never test private functions.
**Usual excuse:** "I need the coverage number." A test that breaks on every refactor is a cost, not coverage.
