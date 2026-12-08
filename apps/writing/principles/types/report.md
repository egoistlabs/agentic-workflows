# Report (cross-team check, findings, issue explanation)

**Reader:** the person who must fix or decide. **Job:** show each problem so they can act without asking back.

## Shape

- A title with the source and date, then one line on scope and impact.
- One H3 per problem, the heading stating the problem and its count: "`apply_link` has the raw source fields instead of `type` and `url` (217 jobs)".
- Under each: **Doc:** the spec quoted verbatim as bullets; an **Expected / Pushed** (or **Stored**) block; then what to change and who changes it.
- IDs and raw lists last.

## Rules

- Problems only. Cut what works, background paragraphs and how you checked.
- Explain an edge case as a concrete step-by-step scenario: numbered steps, the visible outcome, then one ask.
- Open questions hold only the critical findings.
- A doc shared with the person it describes holds facts only. Let the numbers make the point; keep the author's opinions and suggestions out.
- One unit per table column (files or lines, never mixed), with the source of each total.
