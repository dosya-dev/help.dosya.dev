### Spec Compliance

- ❌ Issues found: selection is not guaranteed to stop at the **first** exact ` · ` delimiter. The lazy regex at `apps/help/scripts/translate-help.mjs:212` can skip an earlier delimiter whose remainder begins whitespace and return a later segment boundary, contrary to the explicit Task 6 requirement.
- ✅ Explicit `part: "leading-status"`, exact documented English segment equality, nonempty trimmed literal segments, brace/line-terminator rejection, and same-platform catalog/source provenance are present at `apps/help/scripts/translate-help.mjs:212–222`. Only the two owned code/test files appear in the supplied diff.
- ✅ Existing full-label and prefix branches remain intact at `apps/help/scripts/translate-help.mjs:207–219`; screenshot token kinds remain excluded at line 221, English-only conflicts reject at line 228, and annotation removal resets saved catalog values at line 194. Validation precedes persistent assembly/article/target writes at lines 240–248.
- ⚠️ Cannot verify from this task diff: actual family-plan annotation/application, complete 787-article/285-UI ownership and completion, independent copy reviews/frozen exact-text proof, or final release checks. Actual family annotation is deliberately held by root. Root owns the running full Help suite and its terminal outcome; this review did not duplicate or interrupt it.

### Strengths

- The real mapping and provenance are correct: English `Invited · expires …` at `packages/i18n/web/en.catalog.json:1240`, canonical use at line 1246, Portuguese `Convite enviado · expira …` at `packages/i18n/web/pt-BR.json:98`, and the actual component call at `apps/web/src/components/billing/family-card.tsx:166` agree.
- The new real-family CLI test verifies the incorrect baseline, exact corrected label, unchanged batch/template/sourceHash, absence of ICU arguments in output, provenance and English-conflict rejection, isolated malformed catalog shapes, and removal restoration at `apps/help/test/translate-help-portuguese.test.ts:229–255`.
- Raw catalog-sidecar bytes remain included in checker freshness hashing at `apps/help/scripts/translate-help.mjs:181–187`; resolved prefix/full/status values share the existing protected-value assignment path at lines 223–224.
- Genuine saved evidence shows the real-family regression failing at the prior unsupported annotation gate in `/tmp/help-pt-br-leading-status-red.log`, then **30/30 affected tests in two files passing** in `/tmp/help-pt-br-leading-status-suite.log`. The GREEN output contains no warnings or diagnostics.

### Issues

#### Critical (Must Fix)

- None found.

#### Important (Should Fix)

- `apps/help/scripts/translate-help.mjs:212`: the `(?=\S)` suffix makes first-delimiter selection backtrack past a delimiter when the next character is whitespace. For example, a Portuguese canonical value `Convite enviado ·  expira amanhã · extra` selects `Convite enviado ·  expira amanhã`, rather than the required first segment `Convite enviado`. That selection passes the target checks at line 216 and is emitted at line 224, leaking the remainder into the protected UI label. A focused execution of the exact new regex confirmed this result; the added shape matrix at `apps/help/test/translate-help-portuguese.test.ts:250` does not cover repeated delimiters or whitespace after the first delimiter. Locate the first exact delimiter deterministically, validate the segment and remainder separately, and add isolated source/target regressions proving a later delimiter can never replace the first selection boundary. The same regex also rejects `Convite enviado ·  expira amanhã` despite its nonempty remainder; remainder validation should follow the brief without changing which boundary is selected.

#### Minor (Nice to Have)

- None found.

### Assessment

**Task quality:** Needs fixes.

**Reasoning:** The narrow implementation correctly handles the actual family-card ICU message and retains the existing annotation safeguards, with real CLI regression evidence. Its boundary parser still permits alternate segment selection, which is a direct requirement and output-correctness defect.

**Evidence inspected:** Read the brief, implementer report and entire supplied `task-6.diff` once; inspected both saved RED/GREEN logs without rerunning suites. Named risk: actual same-platform catalog/source mapping; checked only this family-card key in canonical web catalogs/component. Named risks: preservation of sidecar freshness and pre-write validation ordering; because the diff cuts off the surrounding function, inspected `translate-help.mjs:179–249` to see the complete relevant hash and annotation blocks through target writing. Named risk: first exact delimiter selection; a focused Node check of the new regex demonstrated later-delimiter selection and the whitespace-remainder rejection. No git commands or source/catalog/copy/proof edits were performed; only this requested review artifact was written.
