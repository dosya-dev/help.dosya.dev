### Spec Compliance

- ❌ Issues found: the required expanded-target length guard is missing from `apps/help/scripts/translate-help.mjs:158`; protected labels/code are shortened before the canonical checker measures the target. The 30% source budget is calculated, but assembly can accept a longer expanded translation.
- ✅ Verified infrastructure scope: canonical internal `pt-br` locale and mapped `pt-BR`/`pt_BR` tags (`apps/help/src/lib/locales.ts:1`); Portuguese API validation (`apps/api/src/lib/help/types.ts:41`); draft-only generated SQL exclusion (`apps/help/scripts/content.mjs:83`); draft interactions disabled (`apps/help/src/components/ArticlePage.astro:36`); populated migration preservation and locale behavior (`apps/api/migrations/help-portuguese-locale.unit.test.ts:5`); validated per-occurrence catalog annotations (`apps/help/scripts/translate-help.mjs:190`). The diff contains no authored articles, canonical catalog changes, glossary changes, release approvals, deployment or publication changes.
- ⚠️ Cannot verify from this Task 1 diff: all 787 Portuguese articles and 285 interface strings; actual complete source-blind and bilingual reviews of the authored corpus; contemporaneous glossary append/locking; final integration/browser/production-build evidence. These are parent/subsequent-task gates, not missing Task 1 deliverables. The root-owned Portuguese interface dictionary and glossary/voice inputs are external prerequisites, as the report discloses.

### Strengths

- `apps/help/scripts/translate-help.mjs:175`, `:297`, `:325`: checker evidence includes raw output, checker files, report text and annotation bytes; assembly freshness is separately checked; Portuguese whole-review coverage validates ordered keys, counts, reviewer identity and before/after raw manifest hashes.
- `apps/help/scripts/translate-help.mjs:77` and `apps/help/scripts/localized-links.mjs:38`: AST code ranges protect indented and variable-length fenced samples, with real temporary-fixture regressions in `apps/help/test/portuguese-infrastructure.test.ts:51` and `apps/help/test/translate-help-portuguese.test.ts:31`.
- `apps/api/migrations/help-portuguese-locale.unit.test.ts:68`: the populated migration fixture compares all previous language rows, indexes and triggers and checks foreign keys after Portuguese insertion. `apps/admin/src/app/pages/help-portuguese.test.tsx:10` exercises English default and Portuguese-scoped review, feedback and moderation actions.

### Issues

#### Critical (Must Fix)

- None found.

#### Important (Should Fix)

- **Expanded target budgets are not enforced — `apps/help/scripts/translate-help.mjs:158`.** `verify()` checks target identity, tokens, ISO metadata and untranslated text but never restores each target string and compares its expanded length with `s.max`. Assembly writes expanded targets while the canonical checker receives the shorter masked `KEEPTOKEN` projection. Concrete parent-specified evidence: `apps/help/translation-review/pt-br/two-factor.mono-initial.target.json`, key `body42`, has an expanded length of **229 UTF-16 code units against max 228**. Its ordinary Portuguese letters also make this 229 graphemes; it is not a surrogate/combining-mark discrepancy. The tokenized checker representation of the subsequently corrected field measures only 209 code units, demonstrating why that checker projection cannot enforce the expanded limit. Add an explicit expanded-target guard before writing translation/target artifacts, with the agreed length convention, and a regression where tokenized output fits but restored catalog labels exceed the budget. A separately corrected article does not close the infrastructure gap.

#### Minor (Nice to Have)

- **The initial fluency pass is only checked for key presence — `apps/help/scripts/translate-help.mjs:305`.** A `.mono.json` containing every key with `{}` or `null` values passes this new completeness check if later `.mono-rN.json` files provide final entries. That permits a structurally empty first pass despite the intended complete-first-pass guarantee. Require a valid review entry with string `text` and boolean `changed` for every first-pass key before merging later passes; continue permitting genuine `changed:true` rewrites that equal final text.
- **New typecheck noise — `apps/help/test/translate-help-portuguese.test.ts:32`.** The unused `body` binding produces the ts(6133) hint recorded at `/tmp/help-pt-br-task1-typecheck.log:94`; remove it. The same logs contain pre-existing Zod/Props hints, and final Help/API runs include Node's SQLite ExperimentalWarning (`/tmp/help-pt-br-task1-final-help.log:8`, `/tmp/help-pt-br-task1-final-api.log:8`); the evidence is successful but not completely pristine.

### Assessment

**Task quality:** Needs fixes.

**Reasoning:** Locale isolation, migration preservation, draft exclusions and review freshness are well covered and scoped. Expanded target length enforcement is an explicit requirement with a concrete escaped example; it must be fixed before this infrastructure is trusted for final validation.

- **Checks run:** read the supplied full diff once; the first tool response truncated its middle, so missing segments were read separately. The diff cuts off `labelMap`, the middle of `assemble` and review-input construction, so only those function portions were read to judge the changed contracts.
- **Named outside-diff checks:** (1) canonical checker target/glossary/length semantics: inspected `.claude/skills/dosya-translate/scripts/check-batch.mjs` target loading, warning reporting and `visibleLength`; (2) dependency-lock consistency: checked root package/workspace declarations and lock entries, and established Help has no package lock, with the parser already available in the root lock; no lock mismatch finding; (3) draft route integration: inspected `apps/help/src/lib/localized-content.ts`, whose generic locale iteration and published/dev filters accept the new locale; (4) glossary schema for the new target accessor: inspected the Portuguese glossary header/term shape only; (5) parent-named expanded-length escape: measured the specified immutable initial target snapshot and compared the current field's tokenized/checker representation solely as a fixture, without reviewing article copy.
- **Evidence checked without rerunning suites:** `/tmp/help-pt-br-task1-final-help.log` records 306/306 tests, final API 28/28, translator provenance 26/26 and isolated annotation-evidence 1/1. Typecheck reports zero errors, zero warnings and 21 hints. No suites were rerun, no production request was made, and the only file written by this review is this report.
