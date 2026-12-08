# Core principles

These hold for every piece, from a feature doc to a Reddit comment. Each comes from repeated corrections by a human editor ([why](../docs/approach.md)).

## 1. Hold one thought from start to finish

Write the whole piece's thread in one sentence before anything else. Every paragraph picks up what the previous one left open, so the link is in the content itself. Never bolt on a stock connector ("I know because", "So", "That's why") to fake one. The line after an opener finishes the opener's thought. A quote arrives as proof of a point already made. The closing ask ties back to the pain it answers.

Cut a true detail when it breaks the thread. An outline's labelled blocks stacked as paragraphs are not a thread.

## 2. Give the piece one job and one reader

Name the reader and the questions they bring. Restate the job before every revision; a doc that drifts into a neighbouring topic has failed its job even when each section is good. When the reader is non-technical, assume they know no code words.

## 3. Give each fact one home

A fact lives in the place that owns it, and everything else links there:

| Fact | Its home |
| --- | --- |
| Field names, types, enums, request and response shapes | OpenAPI / Swagger |
| Why something was decided | The decision record |
| Setup and environment steps | Their own doc |
| History, ticket plans, who did what | The PR or ticket |
| Exhaustive test cases | The tests or a test-cases file |

Then say each remaining fact once. A fix table points back to the step; it doesn't re-explain it.

## 4. Leave out what goes stale or leaks

Cut what will be wrong next month or what the reader shouldn't see:

- teammate names, dates, prices and batch values in a reusable process doc
- local files, private repos, other teams' file paths, incident trivia
- internal product names, internal targets, vendor names (name the role instead)
- the author's opinions in a doc shared with the person it describes
- any mention that something private exists, even to say it's excluded

## 5. Use the reader's words

Write the term your reader would type into a search, not the team's internal one. Define a coined or specialist word at first use. Spell out an insider phrase as the literal mechanism plus its reason. For a buyer or listener, answer "but why?" before describing how anything works.

## 6. State only what's true now

Check offers, prices and claims against the latest decision. Write plans in the future tense ("will fund"). Mark an estimate as an estimate. Never invent a product detail, credential, number or quote; flag anything the human must confirm.

## 7. Make the structure carry the answer

- Each heading states the answer below it. Read in order, the headings tell the story.
- One paragraph, one job. Split a paragraph that answers two questions.
- Numbered steps for a task, in the order the reader does them. Each fact appears where the reader first needs it.
- Tables for comparisons, with short cells. A diagram beats a wall of text; cut any list that only repeats the diagram.
- Fewer bullets means less to hold in your head, not denser paragraphs.
- A doc stands alone. Never couple it to a sibling tab or the reader's last step.

## 8. Shape it like the house exemplar

Find the closest existing doc of the same kind (the team's recent docs, the repo's past PRs, a tab the human points to) and match its sections, paragraph length and cell length. A first draft longer than its exemplar is wrong.

## 9. Concise means what was asked, and no more

Answer the exact question in the first line. When the human names the parts they want, give only those parts. Report only problems in a check report. A small fix to approved text changes only what was asked and keeps the accepted wording.

## 10. Apply every correction to the whole piece

When the human flags one problem, find every instance of that kind of problem in the piece: one leaked detail means audit all detail, one bad sentence opener means re-read every opener, one wrong tense means check every claim. Check the logic and order too. Recheck headings after changing what's under them.
