### Spec Compliance

- ❌ Issues found: `argument-suffix` does not reliably require a real simple named interpolation. Raw brace scanning at `apps/help/scripts/translate-help.mjs:239–243` mistakes ICU select branch bodies for arguments, violating the named-interpolation requirement.
- ✅ The diff adds only the two owned code/test files. Exact source comparison, same-platform catalog/uses/actual-source-key checks, single-line suffixes, conservative quote/escape rejection, and duplicate-name checks are implemented at `apps/help/scripts/translate-help.mjs:237–258`, subject to the parser defect below.
- ✅ Path mode validates at least two complete plain-text literal labels, every segment's actual catalog/source provenance, exact English reconstruction, protected-kind exclusions and exact Portuguese reconstruction at `apps/help/scripts/translate-help.mjs:202–218`.
- ✅ Existing full/prefix/leading-status branches remain at `apps/help/scripts/translate-help.mjs:225–253`; duplicate-token rejection remains at line 197, saved-default restoration at line 194, and English conflicts at line 262. Both new modes finish validation before assembly/draft/target writes at lines 274–282.
- ⚠️ Cannot verify from this task diff: actual author annotations/application, final 787-article/285-UI completion, copy/native reviews or frozen exact-text proof. These remain root-owned and actual mobile annotations are held. The report documents partitioned passing evidence for all 33 affected tests, not a clean combined affected-suite pass; no such combined pass is claimed here. Raw Task 7 terminal logs are not linked in the supplied report; the root should retain the existing terminal evidence rather than regenerate it.

### Strengths

- The canonical source mapping is correct: actual activity call at `apps/mobile/src/backup/ui/ActivityFeed.tsx:19`, English template/uses at `packages/i18n/mobile/en.catalog.json:5065` and `:5071`, and Portuguese at `packages/i18n/mobile/pt-BR.json:373` support exact lowercase **com backup** and **falharam**.
- Actual settings heading, Backup and Sign out calls occur at `apps/mobile/app/(tabs)/settings.tsx:112`, `:199` and `:223`; canonical English/uses and Portuguese labels agree (`packages/i18n/mobile/en.catalog.json:26270`, `:26140`, `:6018`; `packages/i18n/mobile/pt-BR.json:1553`, `:1543`, `:436`). The path mapping uses these verified mobile labels rather than the generic web label.
- The real-guide CLI regression checks exact four-label output, unchanged batch/template/sourceHash, raw-sidecar freshness and full protected-map restoration at `apps/help/test/translate-help-portuguese.test.ts:282–297`. The isolated matrices check screenshot exclusions, English conflicts, target/draft byte preservation, duplicate names, quote/escape shapes and forged source-file provenance.

### Issues

#### Critical (Must Fix)

- None found.

#### Important (Should Fix)

- `apps/help/scripts/translate-help.mjs:239–243`: `indexOf('{failed}')` and the occurrence regex do not distinguish an ICU branch body containing literal `failed` from a simple `{failed}` interpolation. A valid English message `{state, select, true {failed} failed {problem} other {}}` is accepted as suffix **failed**; Portuguese `{state, select, true {failed} falharam {problema} other {}}` is accepted as **falharam**. Neither message has a `failed` argument: `{failed}` is the `true` branch's literal content, and the selected suffix is the following branch selector. A focused execution of the new selector confirmed both returned strings; a separate execution of the project's existing ICU parser (`.claude/skills/dosya-translate/scripts/check-batch.mjs:265`) accepted both messages and reported only `state: select`. With unchanged matching provenance, the new annotation gate therefore accepts a nonexistent named argument and emits the wrong kind of catalog fragment. Identify simple argument nodes using ICU structure (or safely reject ambiguous structures), and add isolated real-CLI regressions for these branch-body shapes in both source and target. Preserve support for genuine nested `{failed}` arguments in the real activity message.

#### Minor (Nice to Have)

- `apps/help/test/translate-help-portuguese.test.ts:216` and the two new matrix timeouts: the reported combined affected runs ended with timeout failures, including `ENOTEMPTY` cleanup noise. The finite 60-second allowances and final focused GREEN explain the issue, and the report accurately distinguishes all 33 individually covered tests from a clean combined pass. Keep this as a validation limitation; a future normal-load combined run can close it. No broad rerun is requested during this review.

### Assessment

**Task quality:** Needs fixes.

**Reasoning:** The scoped path implementation and real mobile mappings are well supported, and existing annotation safeguards are retained. The suffix selector lacks the ICU structural distinction required to ensure the selected literal really follows a unique simple argument.

**Evidence inspected:** Read the brief, detailed report and complete diff once. The report includes exact commands, RED/focused GREEN and both timeout-red combined results, cleanup noise, and final prefix-only GREEN; no reported suite was rerun. Named risk: same-platform actual-key/uses provenance; checked only the four relevant mobile keys/catalogs and two source files. Named risk: guard ordering and old-mode preservation; because the diff cuts off `assemble`, read `translate-help.mjs:189–297` to complete the relevant block through target writes. Named risk: ICU branch-body ambiguity; inspected the existing canonical checker's parser and executed only the focused adversarial selector/parser comparison. No git commands, subagents or source/catalog/copy/proof edits were performed; only this review artifact was written.
