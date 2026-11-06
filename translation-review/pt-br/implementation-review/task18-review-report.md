# Task 18 independent code/spec review

Reviewed the two-file uncommitted candidate against `8b47a7693`, Task18 brief, implementation report, and requesting-code-review reviewer guidance. Source review was read-only; this requested report is the only checkout file written. No agents were dispatched.

## Strengths

- `apps/help/scripts/translate-help.mjs:40–51` recognizes only the demonstrated View only key with the exact two ordered property assignments and `String(isFolder)` / `String(isBundle)` expressions. Other lead keys retain no-argument calls; optional/generic `t` calls, spreads, unknown values and third arguments reject.
- Existing canonical helper body, binding, two-statement renderer and bold-span proof remains intact (`:29–39`, `:55–71`). The actual caller is `apps/web/src/components/share-modal.tsx:606–607`, and both current catalog leads match the intended complete first sentences.
- Source/provenance, whole plain first-sentence validation, and annotation removal behavior remain in place. Caller/lead validation occurs before the first assembly write (`:519–542`). Negative tests compare assembly, target and draft bytes.
- Rendered-lead checker hashes now include the selected source entry, target value and actual caller bytes (`:307–313`), without extending unrelated non-opted hashes. The optional fifth archive `it.each` callback argument change at `apps/help/test/translate-help-portuguese.test.ts:645` is a minimal type correction with no runtime case change.

## Issues

### Critical

None.

### Important — complete message parse failure can make the copied lead disagree with the actual UI

**Location:** `apps/help/scripts/translate-help.mjs:490–496` (existing prefix gate relied upon by the newly accepted parameterized caller at `:44–50`); missing negative coverage at `apps/help/test/translate-help-portuguese.test.ts:166–176`.

`renderedLead` accepts a plain first sentence and any nonempty remainder without checking whether the complete target message parses in the app. The actual translator parses the entire message and falls back to English on parse failure (`apps/web/src/i18n/translator.ts:49–63`; parser in `apps/web/src/i18n/icu.ts:16–104`). Thus a broken ICU remainder can change the UI lead even though its raw Portuguese prefix remains plain.

Independent isolated proof used the actual copied ShareModal caller, actual selected English catalog entry, actual CLI, and the actual web `makeT` implementation (transpiled in memory, without changing source). Only the copied selected Portuguese value was changed to:

```text
Só visualização. {isFolder, select, true {a pasta} other {o arquivo}
```

The missing final closing brace is in the remainder. Observed output:

```json
{"assembleStatus":0,"stderr":"","protectedValue":"**Só visualização.**"}
{"actualRuntimeLead":"View only."}
```

The assembler therefore writes a Portuguese control that the actual runtime does not show. This violates the exact UI copy gate. The temporary fixture was removed after the proof; canonical caller/catalog files were untouched.

**Fix:** validate complete selected message parse validity using the actual runtime parser semantics before accepting the rendered lead. Parsing need not evaluate, select, translate or render any ICU branch. Add a real CLI test mutating the copied target remainder to malformed nested ICU and assert rejection before assembly/target/draft writes, while keeping the actual valid nested-select message accepted. A balanced-brace-only check is insufficient because the runtime rejects other malformed ICU forms too.

### Minor

No code findings.

## Freshness interpretation checked

An independent isolated CLI lifecycle proof confirmed that a comment-only actual caller change makes `status` report `staleCheckerEvidence:1`, `independentAiReviewed:0`, and `staleAiReviewEvidence:1`. Successful reassembly refreshes the checker hash and preserves previous genuine mono/meaning acceptance when the exact source/target/assembly proof is unchanged. The coordinator clarified that this unchanged-output reuse is intentional. It is not a finding. The implementation report's phrase “requires reassembly/review” should be read as requiring fresh checker validation, not necessarily another linguistic reread for a comment-only change. Actual renderer/helper drift must still fail reassembly.

## Verification and limits

- Independent `node --check apps/help/scripts/translate-help.mjs`: exit 0.
- Independent `git diff --check -- apps/help/scripts/translate-help.mjs apps/help/test/translate-help-portuguese.test.ts`: exit 0.
- The two isolated real CLI proofs above completed with exit 0 and cleaned up their temporary fixtures.
- Root owns the pending full Help suite. Reported Help typecheck and focused archive results were reviewed as supplied evidence, not rerun here. No claim of a fresh full-suite pass is made.

## Declined to judge

- Translation quality, glossary decisions, published locale artifacts and approval content: outside this code-only Task18 review.
- Requiring a new linguistic reread solely for unchanged visible output after comment-only caller evidence changes: coordinator explicitly confirmed existing proof reuse is intended; checker staleness before reassembly was verified.
- Whole-caller hashing being conservative about unrelated caller comments: intentional evidence policy, not an optimization defect.

## Assessment

**Ready to merge: With fixes.** The narrow caller support and atomic prefix validation are otherwise consistent with the brief. Complete-message parse validity must be established before treating the raw target first sentence as the actual rendered UI lead; then rerun focused regressions and root's final full Help suite.

## Scoped rereview — fix round 1

**Important 1: ADDRESSED.** Reviewed only the round-1 fix relative to the prior review-package candidate, including the appended implementation report and regression test.

`apps/help/scripts/translate-help.mjs:491–501` now imports the actual pure web `parseIcu` and requires both complete selected messages to parse before returning their plain first sentences. The parser is the same one that controls `makeT` fallback, so the previously demonstrated malformed Portuguese remainder is rejected. This validates syntax without selecting, evaluating, translating or rendering branches. The first write remains after label validation; exact caller/helper/binding/bold checks are unchanged. Parser bytes join the conditional rendered-lead freshness evidence at `:312`; non-opted batches do not import or hash it. The URL resolves to the actual runtime parser, which is pure and has no runtime imports. Direct TypeScript import is supported by the active repository Node v22.20.0 environment; `.nvmrc` and the relevant test CI use Node22.

The new real CLI regression (`apps/help/test/translate-help-portuguese.test.ts:179–191`) first accepts the actual valid nested-select catalogs, rejects six malformed remainder forms separately in source and target (12 mutations), checks unchanged assembly/target/draft bytes, restores the valid messages, and verifies `**Só visualização.**`. The malformed forms include balanced braces with invalid grammar, so coverage does not merely mirror a brace-count implementation. The isolated copied caller now includes the parser dependency. Existing freshness coverage additionally mutates only the copied parser bytes and requires stale-checker rejection (`:199–200`).

Independent focused verification completed:

```text
npm test -- --run test/translate-help-portuguese.test.ts -t 'trigger runtime parse fallback' --testTimeout 120000 --maxWorkers 2
Test Files  1 passed (1)
Tests       1 passed | 53 skipped (54)
Duration    19.41s
Exit        0
```

This selected test includes the valid nested-message positive, all 12 malformed-message mutations, atomicity checks and valid-message restoration. Independent syntax and scoped diff checks also exited0. The implementer's reported broader ShareModal run is 9 passed / 45 skipped; this rereview did not repeat that entire group. Root retains the ongoing fresh typecheck and final full Help suite.

**New findings from the fix:** none. The earlier unchanged-output linguistic proof reuse clarification remains valid, and the implementation report wording now states it accurately.

**Scoped verdict:** approved for root's remaining final validation. The Important1 blocker is closed; no new critical, important or minor issue was found in the fix. This does not claim the pending full Help suite or fresh typecheck has passed.
