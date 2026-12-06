# 02 Respect boundaries
**Rule:** validate at the edge; trust what is inside.
**Apply when:** data crosses a process, network, file or user boundary.
**How:** parse into a typed shape once at the boundary; reject early with a clear error; inside, pass the typed value, not the raw one.
**Usual excuse:** "I will check it where I use it." That makes every use a place to forget.
