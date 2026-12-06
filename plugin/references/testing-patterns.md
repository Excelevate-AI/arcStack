# Testing patterns

- **Arrange, act, assert.** One behaviour per test; the name says the behaviour ("refund rounds half up").
- **Test at the public interface.** Never assert on private calls or internal state.
- **Mock at the boundary only** (network, clock, filesystem, randomness). Do not mock the unit under test or your own modules.
- **Prefer real, small fixtures** over elaborate factories. Keep data visible in the test.
- **Table tests** for many inputs to one rule.
- **Property tests** for invariants (round trips, ordering, idempotence).
- **Regression test first** for every bug: see it fail for the right reason, then fix.
- **Flaky means broken.** Fix the cause (time, order, shared state); never add a retry.
- **Speed matters:** unit in milliseconds, integration in seconds, end to end only for critical journeys.
- **Never edit a test to make it pass** unless the requirement itself changed, and then say so.
