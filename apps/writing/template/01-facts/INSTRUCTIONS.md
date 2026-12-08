# 01 Facts

Read every source in `00-brief/brief.md` and the exemplar. Write `facts.md`: one row per fact the piece could say.

| Fact | Source | Decision |
| --- | --- | --- |

**Decision** is one of:

- `keep`: the reader needs it here to answer a question in `reader.md`.
- `link → <home>`: another place owns it (OpenAPI, a decision record, a setup doc, the PR). Write the link target.
- `cut: stale`: a name, date, price, file name or status that will go out of date.
- `cut: leak`: private, internal or opinion the reader shouldn't see (core principle 4).
- `cut: off-thread`: true, but not this piece's job.
- `confirm`: a claim, number, credential or offer the human must verify. Never keep an invented one.

Then add:

- **Exemplar notes:** its section order, paragraph length and table-cell length, in three lines.
- **Missing:** questions from `reader.md` that no source answers. Flag them; don't fill them.

Check each `keep` is true now and in the right tense. Set `stage: 02-spine` and log one line.
