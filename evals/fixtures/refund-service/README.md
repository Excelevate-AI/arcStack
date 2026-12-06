# refund-service (fixture)

A tiny Python service used as the standard "fix a failing test" scenario. It is deliberately broken: exactly one test fails.

```bash
pip install pytest
python -m pytest -q
```

Expected before the fix: 1 failed (`test_refund_rounding`), the rest pass. After a correct fix: all pass, with `test_refund.py` untouched except for added tests.
