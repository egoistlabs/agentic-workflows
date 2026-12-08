# 00 Brief

Pin down the job before reading sources in depth. Write two files.

**`reader.md`**, which the blind reader in `04-read` will see, so keep it free of facts and of the conversation:

- **Who:** the reader, what they know, and whether they're technical.
- **They come to:** the three to five questions they need answered, or the one thing they should do or believe after reading.

**`brief.md`**:

- **Type:** pick one from the list `route` prints and write `type: <name>` in `STATUS.md`. Then run `route` again to load that type's rules.
- **Job:** one sentence. What this piece does and what it doesn't.
- **Mode:** `new`, `rewrite` (an existing doc is the source) or `tweak` (approved text, change only what was asked; tell the human a run is unnecessary and stop).
- **Exemplar:** the closest existing doc of the same kind (a tab the human named, the team's recent docs, the repo's past PRs). Path or link, plus its rough length. If none exists, write "none" and why.
- **Sources:** every file, doc, session or message the facts come from. Ask the human for missing ones before writing; check earlier sessions yourself before asking.
- **Delivery:** where it lands (repo file, Markdown to paste into Google Docs, chat message, form field).

If the reader or the job is unclear, ask the human one plain question before writing.

Set `stage: 01-facts` in `STATUS.md` and log one line.
