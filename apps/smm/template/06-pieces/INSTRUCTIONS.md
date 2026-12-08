# 06 Pieces

Write one file per piece in `05-series/series.md` and the fast lane: `<series>-<nn>-<short-title>.md` here (fast lane: `fast-<nn>-<short-title>.md`). Copy `piece-template.md` and fill every field. The `brief` field is the format's brief template: `agentic-smm formats show <format>`.

Rules:

- **One idea per piece.** If a paragraph or slide says "and also", it becomes another piece.
- **True stories only.** Every number and result matches a `public` entry in `<brand>/story-bank.md`. `soft` stories are told without numbers; `private` ones are never used. List each claim and its story id in `risk check`.
- **Story Diamond:** fill the piece's `## Story Diamond` lines from `principles/conversion.md`, each with its source. Every piece carries value; offer pieces carry all four. Write `missing` rather than a made-up claim, and drop the offer from a piece with no proof.
- **Hooks:** 5–10 variants in the audience's words (`02-audience/audience.md`), top 3 marked. Each opens the gap between today and what they want and holds the answer back. Keep the rest for re-posts and A/B tests.
- **Order:** hook (curiosity, loop opened), their pain and a true story (emotion), then the usable thing (value), the proof, and a CTA tied back to the pain. Reel scripts and carousel slides follow this order.
- **Open loops:** every script follows `## Open loops` in `principles/conversion.md`: the hook's loop closes only near the end, the payoff is teased in the first 8 s, each part opens the next loop before closing one, and every loop pays off.
- **Words:** every reel script, slide text, caption and text post is written with the write-it skill (reels as a `script`: one story in a quote block). No word, beat, slide or length caps: a piece runs as long as its idea needs.
- **Visuals:** planned with make-video for reels and make-image for carousels and images.
- **Slide text, image text, captions and text posts** are drafts in the voice of `<brand>/brand.md`. The human edits them.
- **Offer pitches:** at most 1 in 4 pieces.
- **No repeats too soon:** a hook pattern waits 14 days and a main story 30 days, based on the repo's `content/used.md`. A deliberate repurpose of a winner is exempt.

`agentic-smm check <slug>` arrives in build step 2; until then check each rule by hand and fix what fails.

Write `pieces.md`: one row per piece (file, series, no., format, working title, top hook, diamond count, CTA), then any rule you could not meet and why.

CHECKPOINT: show the human `pieces.md` and the piece files, and stop. After approval, add `approved: yes` to `pieces.md`, log their words in STATUS.md, and set the next stage.
