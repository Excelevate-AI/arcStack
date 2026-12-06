# Definition of done

A change is done only when every line is true and you can show the evidence.

- [ ] It does what the brief says, checked by running it, not by reading it.
- [ ] A test exists that would fail if the behaviour broke, and it was seen to fail first.
- [ ] The full relevant test suite passes; the command and result are shown.
- [ ] No test was weakened, skipped or deleted without a stated reason.
- [ ] Lint, type check and build pass.
- [ ] Edge cases and error paths are handled, not only the happy path.
- [ ] No secrets, debug output or dead code are left in the diff.
- [ ] Anything a reader could not guess is documented where they will look.
- [ ] The diff is small enough to review, or its size is explained.
- [ ] Risky changes (auth, money, data, migrations) had a human look.
- [ ] Follow-up work is written down, not remembered.
