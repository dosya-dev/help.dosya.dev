# Independent Task 9 code review

Scope: uncommitted changes in `apps/help/scripts/translate-help.mjs` and `apps/help/test/translate-help-portuguese.test.ts`, baseline `b2d801840`, against `task9/brief.md`.

## Findings

- **P2 — Initial-capital plain-label validation accepts paths and Unicode directional controls** (`apps/help/scripts/translate-help.mjs:294`). The brief requires both complete labels to contain no controls or paths. `plainLabel` blocks backslashes/arrows and C0/C1 controls, but `/` and Unicode directional controls remain ordinary Markdown text. With the actual `duplicates.label.newest` English source and actual component provenance, setting only the isolated Portuguese catalog target to `Mais/recente.txt` or `Mais\u2066recente` causes the real `assemble` CLI to exit 0 and write those values unchanged as bold labels. The same predicate also accepts a source such as `newest/file.txt`. Reject path syntax and directional/format controls for this new part and add invalid-source/target regression cases. The existing invalid matrix does not cover these cases.

## Evidence and limits

Read the task brief, two-file diff, surrounding annotation/provenance/conflict/budget handling, actual web duplicates component, catalog entries, red regression log, and focused passing log (1 passed / 23 skipped). Independently exercised the actual CLI in a disposable fixture using copied scripts/catalogs and repository app provenance; both disallowed Portuguese targets assembled successfully (exit 0). Disposable fixture removed. No repository source/content/catalog/glossary/queue changes made; no concurrent full suite run. Full Help verification remains the coordinator's responsibility.

Apart from the finding above, the diff preserves occurrence-specific matching, first-character-only transformation, target casing, catalog-value restoration, provenance checks, duplicate/conflict rejection, and expanded-budget enforcement. No publication or human/native approval assessment is made.
