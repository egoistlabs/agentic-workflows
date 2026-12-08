# Change list (doc edits to paste, release notes, PR body)

**Reader:** the person applying or releasing the change. **Job:** let them act with no interpretation.

## Shape

- **Doc edits to paste:** in doc order. For each: "Find the row starting with…", "It says now: '…'", then one code box per changed cell or paragraph, not the whole row. Keep backticks inside so code renders. Follow the doc's status legend (✅ existing, 🆕 new). The smallest set of edits that keeps the doc true is the right one.
- **Release notes:** two or three labelled lines (`Environment variables`, `Database changes`, `Release order`). The PR links to them instead of repeating them.
- **PR body:** Docs link, ticket link, Summary (one line plus three to six bullets), Testing (what you actually ran). Commits are one short line.

Match the length of the repo's existing PRs and parent tickets.

## Cut

- anything the releaser or reviewer doesn't act on
- mentions of other systems the reviewer doesn't need
- behavior changes that don't change the doc's meaning
