# Task 8 implementation report

Implemented the occurrence-specific `part: "trailing-status"` catalog annotation in `apps/help/scripts/translate-help.mjs`. The actual Files header can now yield **todas as pastas** from `files.label.librarykindAllFolders` without selecting the unrelated uppercase map action. Independent code review remains pending. No commit or publication was made.

## Root cause and contract

The Files component renders `files.label.librarykindAllFolders`, whose catalog values are `{libraryKind} · all folders` and `{libraryKind} · todas as pastas`. Extraction's case-insensitive standalone-label lookup instead finds `map.action.allFolders` (**Todas as pastas**). Existing `argument-suffix` includes the middle dot, so it does not represent the cited standalone header status.

The new annotation validates the entire template in both catalogs: exactly one simple argument, an ASCII-space/middle-dot/ASCII-space separator, then a complete nonempty plain literal. The argument name must match between languages, and the complete English literal must exactly equal the annotated occurrence's source value. It refuses prefixes, extra or nested arguments/ICU branches, extra separators, edge whitespace, control characters and Unicode line separators, and Markdown/HTML/code-shaped literals. It does not perform generic substring replacement.

Existing occurrence source-value/kind checks, catalog `uses` provenance, actual source-file key presence, duplicate and English-only conflicts, restoration after annotation removal, and restored UTF-16 budgets remain in force. Unsupported shapes fail before assembly is saved or target/draft artifacts are written. Budget failures retain existing target/draft files or leave them absent.

## Changed files

- `apps/help/scripts/translate-help.mjs`: 18 added/changed lines for whole-template validation and assembly selection.
- `apps/help/test/translate-help-portuguese.test.ts`: 69 added lines, four real-CLI test cases using isolated temporary fixtures and copied catalogs.
- Task 8 report/evidence files in this directory only.

Exact implementation/test patch: [change.diff](change.diff). No glossary, article, catalog, app source, fidelity proof or global queue changes were made for this task. The snapshot pair [protected-inputs.before.json](protected-inputs.before.json) / [protected-inputs.after.json](protected-inputs.after.json) verifies 794 files: 787 canonical English help articles, six relevant catalog files, and the actual Files component, by raw SHA256 before implementation and after the full suite.

## Red-first evidence

Applied the full systematic-debugging and TDD guidance, including `writing-good-tests.md`, then verification-before-completion. Before changing production code, ran this from `apps/help`:

```sh
npm test -- test/translate-help-portuguese.test.ts --maxWorkers=1 --testTimeout=60000 --testNamePattern='trailing.?status'
```

Expected RED, exit 1, four tests failed because the valid annotation was unsupported (`Catalog UI label does not match canonical source/provenance`). [red.log](red.log) preserves the complete run. Failed test names:

- resolves the real Files header trailing status without changing other labels or canonical extraction
- rejects unsupported trailing-status template shapes in the English catalog before changing artifacts
- rejects unsupported trailing-status template shapes in the Portuguese catalog before changing artifacts
- keeps trailing-status occurrence provenance, conflict and expanded-budget guards before target writes

The positive regression asserts the actual key's lowercase target, unchanged unrelated uppercase label, retained English screenshot label, canonical source/batch/template/hash preservation, and restoration after removing the annotation. The negative matrix mutates only isolated catalog copies in both languages. It covers shape restrictions, variable mismatches, unknown/other occurrences, reason/source/provenance errors, actual-file key absence, duplicate/conflicting annotations, missing target strings, and UTF-16 overflow. It checks both absent artifacts and unchanged existing artifacts on failures. Fixtures use the existing reliable `afterEach` cleanup.

## Verification

Tests ran sequentially with one worker and 60000 ms per-test timeout; no concurrent build/test process was launched by this agent.

1. Focused command above after implementation: exit 0; **4 passed**, 19 unrelated tests skipped. [focused-green.log](focused-green.log)
2. Both affected translator files together:

   ```sh
   npm test -- test/translate-help.test.ts test/translate-help-portuguese.test.ts --maxWorkers=1 --testTimeout=60000
   ```

   Exit 0; **39 passed across 2 files**. [combined-green.log](combined-green.log)

3. Full Help project suite, with no test selection:

   ```sh
   npm test -- --maxWorkers=1 --testTimeout=60000
   ```

   Exit 0; **324 passed across 22 files**, no failed tests. [full-help.log](full-help.log). The run emitted Node's SQLite `ExperimentalWarning`; no unrelated code was changed to suppress it.

4. `node --check apps/help/scripts/translate-help.mjs`: exit 0.
5. `git diff --check -- apps/help/scripts/translate-help.mjs apps/help/test/translate-help-portuguese.test.ts`: exit 0.
6. Post-suite raw SHA256 comparison: **all 794 protected snapshots unchanged**.

No unresolved implementation/test failures. Root independent review and the held article's own assembly/fluency/full-fidelity workflow remain separate. Native human sign-off remains pending.
