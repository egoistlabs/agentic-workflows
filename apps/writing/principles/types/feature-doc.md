# Feature doc (repo `docs/`, README)

**Reader:** an engineer who will change or call this feature. **Job:** explain behavior and the rules that span fields; link everything else.

## Shape

1. Two or three sentences: what the feature does and the path the doc follows ("one learner from the enrollment email to enrollment"). Link the decision record and say Swagger owns the schemas.
2. The flow: a Mermaid chart or arrow block, then numbered steps.
3. One H2 per step or behavior, each a claim ("The first payment enrolls the learner").
4. Rules that apply across fields, settings that only this doc owns.
5. A failure table: `Case | What happens`.
6. Optional: how to read a failure in the logs, what's still done by hand, an engineering reference.

About 95 to 150 lines. A repo README follows the same idea: what it is, before you start (each prerequisite with its reason), set up ("if it runs without error, setup works"), where the files are.

## Cut

- field tables, per-field null/empty rules, type keys and ID mappings (OpenAPI owns them)
- local setup, CORS, env tweaks: they get their own doc
- other systems' file paths and incident dates; name another system only for parity ("matches the old service's rating")
- implementation status and history once the code lands: present tense only
