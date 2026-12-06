# 14 Migrate callers, then delete
**Rule:** move every caller to the new API, then delete the old one.
**Apply when:** replacing an interface or deprecating a feature.
**How:** list callers, move them in small steps, confirm zero usage, delete the old code in its own change.
**Usual excuse:** "keep both for safety." Two paths forever means twice the bugs.
