# 04 Read (blind)

A fresh reader tests the draft. You don't do this stage yourself.

Start a subagent with only `00-brief/reader.md` and `03-draft/draft.md` (absolute paths; `route` prints them). Tell it nothing about the topic, the sources or the conversation. Give it this prompt:

> You are the reader described in reader.md. Read draft.md once, top to bottom, as that person would. Then write, as text in your reply:
> 1. For each question in reader.md: the answer you found, the heading you found it under, or "not found".
> 2. Every place you lost the thread: where a paragraph didn't follow from the one before, or an opener left you hanging.
> 3. Every word or phrase you couldn't decode.
> 4. Every fact you read twice.
> 5. Anything that felt like a detail you didn't need.
> Quote the draft for each point. Don't suggest rewrites.

Save its reply verbatim as `review.md`. Set `stage: 05-polish` and log one line with the count of "not found" answers.
