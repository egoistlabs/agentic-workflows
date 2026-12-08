---
name: write-it
description: Write anything a person will read so it sounds like a human wrote it, with agentic-writing. Short pieces get a quick pass; long ones get a staged run (brief, facts, spine, draft, blind read, polish). Covers docs, READMEs, team doc tabs, how-tos, design docs, plans, reports, PR bodies, release notes, pitch copy, form answers, scripts, posts, comments, messages and emails, in any project. Use whenever you write or rewrite prose for people, or when asked to unslop, simplify, add a human touch, apply techdoc or the writing principles, or continue a run in .writing/.
---

The tool is the `agentic-writing` command. If it is not on PATH, run `node <repo>/dist/cli/main.js`, where `<repo>` is this app's folder: resolve the real path of this skill's folder (it is usually a link), then go up two levels.

Pick the path by size. When unsure, ask the human.

## Quick pass: messages, posts, comments, emails, short answers

1. Run `agentic-writing rules <type>` (types: feature-doc, team-doc, design-doc, report, change-list, pitch, script, post, message). It prints the human's learnings, the core principles, the sentence pass and that type's shape.
2. Write the one-sentence thread first, then the piece.
3. Run the sentence pass on every sentence before you show it, the first draft included.
4. When the human corrects you, fix that kind of problem across the whole piece and append the lesson to the learnings file `rules` names.

## Full run: docs, plans, reports, pitches, scripts, anything over a page

1. From the root of the human's repo, run `agentic-writing new <slug> [--type <type>]`. Make sure the repo's `.gitignore` has `.writing/`; ask before adding it. For an existing run, `agentic-writing list`.
2. Loop: run `agentic-writing route <slug>`, do the stage it prints, update `STATUS.md` (stage line and one log line), route again.

- Write only inside the current stage folder, plus `STATUS.md` and the learnings file.
- Apply the principles `route` prints at that stage, not your memory of them.
- At each CHECKPOINT (`02-spine/spine.md`, `05-polish/final.md`), show the file and stop. Write `approved: yes` only after the human approves in this conversation, and log their own words.
- `04-read` is blind: a fresh subagent gets only the two files `route` names. Never do it yourself or pass it context.
- When the human corrects anything, fix that kind of problem across the whole piece, then append the lesson to the learnings file (`learnings:` in `STATUS.md`) as `- <date> (<slug>): <what to do or avoid next time>`. One line, true beyond this piece.

After `05-polish` is approved, deliver `final.md` where `00-brief/brief.md` says. Do not commit unless asked.

## Tweaks and chat

A tweak to approved text changes only what was asked. A chat reply opens with a one-line answer, then a few bullets and at most one question. Both still get the sentence pass.
