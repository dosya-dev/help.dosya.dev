# Task 8 independent code review

Assessment: **ready**. No blocking or nonblocking correctness findings in the scoped uncommitted diff against base `a7cf99b60d2c065bff8bdd46385ca768880e5cd7`.

Reviewed only `apps/help/scripts/translate-help.mjs` and `apps/help/test/translate-help-portuguese.test.ts`, against `brief.md`; also inspected `report.md`, `change.diff`, archived RED/green logs, the actual Files component and the relevant catalog entry. This is a code review, not translation fluency approval or publication approval.

## Contract and implementation evidence

- `apps/help/scripts/translate-help.mjs:239–250`: `trailing-status` parses the complete message in each language. Anchoring plus full-match equality excludes trailing-newline anchor behavior; the grammar requires exactly one simple argument followed by exact ASCII spaces around a middle dot. Braces, additional middle dots, C0/C1 controls and Unicode line separators cannot enter the literal. Edge whitespace, Markdown/HTML/code syntax and parsed non-plain text are rejected.
- `apps/help/scripts/translate-help.mjs:291–304`: both parsed messages must exist, the argument names must match, and the complete English suffix must equal the occurrence's exact source label. The branch then uses the complete Portuguese literal. It retains the existing token-kind/source-value, documented reason, catalog `uses`, actual source-file key-presence, duplicate and conflicting-annotation gates; it does not introduce substring or global replacement.
- Shape/provenance rejection remains before assembly persistence and target/draft writing. Restored UTF-16 verification remains before target/draft writes. The existing assembly-save-before-budget-check behavior is unchanged; the new tests appropriately require target/draft immutability for budget failures.
- `apps/web/src/pages/files.tsx:1725` uses `files.label.librarykindAllFolders`; its actual EN/BR entries are `{libraryKind} · all folders` / `{libraryKind} · todas as pastas`. The new positive test exercises this key and verifies the lowercase result independently of the unrelated uppercase map label.

## Regression coverage and independent verification

The added real-CLI tests cover exact occurrence selection, the unchanged uppercase occurrence and English screenshot label, canonical source/batch/template/hash preservation, annotation removal, invalid shapes in either language, mismatched variables, partial labels, ICU/nested/extra arguments, multiple segments, Markdown/HTML/code, control whitespace, provenance/source-file failures, duplicate/conflicting annotations, missing translations, and expanded UTF-16 overflow. Shape failures check both absent outputs and byte-for-byte preservation of existing assembly/target/draft files. Budget failures check absent and existing target/draft files.

Independently reran from `apps/help`:

```sh
npm test -- test/translate-help-portuguese.test.ts --maxWorkers=1 --testTimeout=60000 --testNamePattern='trailing.?status'
```

Exit 0: **4 passed, 19 skipped** (12.46 s). Independently ran scoped `git diff --check`: exit 0. Archived logs support the reported red-first four failures, combined 39 passing tests, and full Help suite 324 passing tests; the full suite was not rerun during review to avoid redundant concurrent build/test activity.

No material missing negative case or regression was identified. Existing broader annotation helpers and catalog extraction behavior are outside this diff's scope.
