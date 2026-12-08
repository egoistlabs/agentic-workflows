# agentic-writing

Write things people want to read: docs, plans, posts, scripts and messages that sound like a person wrote them. It works in any project. Short pieces get a quick pass against the principles, and long pieces go through numbered stages where one agent works from files, with two approvals from you.

Where the principles come from and why the stages look like this: [docs/approach.md](docs/approach.md).

## Setup

From the root of the agentic-workflows folder, run `npm run setup` (see the [root README](../../README.md#setup)). It builds the tool, puts `agentic-writing` on PATH and links the `write-it` skill into your agent's skills folder.

## Writing something

Ask your agent to write it ("draft the feature doc for X", "reply to this thread", "unslop this post"). The skill picks the path:

- **Quick pass** for messages, posts, comments and emails: the agent loads the rules with `agentic-writing rules <type>`, writes, and runs the sentence pass before showing you anything.
- **Full run** for anything over a page:

| Stage | Writes | Why it exists |
| --- | --- | --- |
| `00-brief` | `reader.md`, `brief.md` | Fix the reader, the job, the type and an existing doc to match |
| `01-facts` | `facts.md` | Keep, link, cut or confirm every fact before drafting |
| `02-spine` | `spine.md` | Agree the one thread and the headings before any prose. **You approve it.** |
| `03-draft` | `draft.md` | Write only from the spine and the kept facts |
| `04-read` | `review.md` | A fresh subagent reads as your reader, seeing only `reader.md` and the draft |
| `05-polish` | `final.md` | Fix every finding across the whole piece. **You approve it.** |

Runs live in `.writing/<slug>/` in your project, and git ignores them.

## Learnings

Every correction you make becomes one line in a learnings file, which the agent reads before it writes. The file is `~/.agentic-writing/learnings.md`, so your corrections follow you to every project. A project with a brand pack uses its `brand/learnings.md` instead, shared with the other apps.

## Commands

| Command | Does |
| --- | --- |
| `agentic-writing rules [type]` | Prints the learnings, core principles, sentence pass and the type's shape |
| `agentic-writing new <slug> [--type <type>]` | Copies `template/` to `.writing/<slug>/` |
| `agentic-writing route <slug>` | Prints the current stage, its principles, checkpoints and instructions; refuses a skipped checkpoint |
| `agentic-writing list` | Lists the runs in this project |

Types: `feature-doc`, `team-doc`, `design-doc`, `report`, `change-list`, `pitch`, `script`, `post`, `message`.

## Layout

- `principles/core.md`: ten rules for every piece. `principles/sentences.md`: the sentence pass. `principles/types/`: shape and rules per type.
- `stop-slop/`: a copy of the MIT-licensed stop-slop skill by Hardik Pandya, which the sentence pass runs.
- `template/`: the stage folders and `stages.json` (order, checkpoints, which principles each stage prints, the blind stage).
- `src/core/`: functions that return data (`newRun`, `runState`, `rules`, `listRuns`). `src/cli/` only prints them.

To add a type, write `principles/types/<type>.md` with a reader, a job, a shape and what to cut.
