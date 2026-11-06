# Task 18 implementation report

Implementation is in the existing help-portuguese worktree. No commit has been made. Root retains independent review and final full Help suite ownership.

## Scope and investigation

Only `apps/help/scripts/translate-help.mjs` and `apps/help/test/translate-help-portuguese.test.ts` were changed, plus this requested report. Existing generated/catalog/glossary/Portuguese draft changes in the worktree were left untouched. No canonical caller, catalog, source article, copy, glossary, approval or published locale was edited. No build, deployment, push or merge was run.

Read Task18 brief, systematic-debugging, test-driven-development (including writing-good-tests), and verification-before-completion. The actual ShareModal line606 invokes `leadAndRest(t(key, { isFolder: String(isFolder), isBundle: String(isBundle) }))`. The old renderer proof required one `t` argument. Actual English and Portuguese messages have complete plain first sentences and nested ICU only in their remainders.

## Changes

- The AST proof accepts the exact View only catalog key with exactly two ordered identifier property assignments and exact `String(isFolder)` / `String(isBundle)` conversions. Missing/extra/spread/computed/shorthand/unknown arguments, different names/expressions, optional and generic calls reject. Other rendered lead keys retain the no-argument `t` shape.
- The canonical helper body, array binding, two-statement renderer block, and first bold span checks remain. Complete plain first-sentence and provenance checks remain; ICU branches are not evaluated or translated. Removing the opt-in annotation restores normal full-label assembly.
- Checker hashes for rendered-lead annotations now include SHA256 of the whole actual caller file, the selected English catalog entry, and the selected target catalog value. No evidence property is added for non-opted batches. Whole caller hashing intentionally makes even a comment-only caller change stale and requires reassembly for fresh checker validation. Exact unchanged genuine linguistic proofs may validly be reused after reassembly; a new linguistic reread is not inherently required for a comment-only change.
- New isolated real CLI tests cover actual View only and metadata output, the prior no-argument lead, atomic caller/helper/bold/binding rejection, nonplain or argument-dependent leads, source-entry/target/caller freshness, and unchanged non-opted hash behavior. Test mutations affect only copied temporary caller/catalog files.

## RED/GREEN evidence

1. Before production edits, ran `npm test -- --run test/translate-help-portuguese.test.ts -t 'actual parameterized ShareModal View only'` from `apps/help`. Genuine CLI positive failed with `Catalog UI label is not an actual rendered lead: fixture.md:keep00000` at the old argument-count renderer proof (1 failed, 47 skipped).
2. After the narrow AST fix, ShareModal tests exposed the freshness gap: recording reviews still succeeded after comment-only caller mutation. An initial metadata fixture used a terminal period that extraction did not protect; corrected it to the actual Help period-omitted label, without changing production behavior.
3. Ran `npm test -- --run test/translate-help-portuguese.test.ts -t 'invalidates parameterized ShareModal|no-argument ShareModal photo'` before adding freshness hashing. Metadata passed; freshness independently failed because record-reviews returned zero after caller change (1 failed, 1 passed, 50 skipped).
4. After scoped evidence hashing, `npm test -- --run test/translate-help-portuguese.test.ts -t 'ShareModal'` passed all 7 selected tests (45 skipped). Additional final fixture coverage was then added for omitted-period actual usage, selected English entry changes and no-opt-in hash behavior.
5. Started the complete Portuguese file (53 tests) with the default Vitest timeout. At root's request, interrupted only this redundant local run (own PID43985/session24801) before a final aggregate result, because root will run the final full Help suite with `--testTimeout 120000 --maxWorkers 2`. The interrupted file run exited130 and is explicitly **not a green verification result**. No owned test process remains running. Final suite verification remains with root.

`node --check apps/help/scripts/translate-help.mjs` and `git diff --check` both exited 0. Self-review confirmed the source/copy/catalog/glossary/approval restrictions, strict key-specific shape, plain-lead gate, conditional evidence hashing, and atomic pre-write failures. Root will run the independent review and final full Help suite before any code-only commit.

## Additional final-gate type correction

Root requested a minimal fix for the pre-existing TS2345 in the owned Portuguese test file after its final Help Astro typecheck. The archive `it.each` data includes four-item tuples, while its callback required five arguments. Changed only the fifth callback parameter to `sourceTerminalPeriod?:string`. No cases, values, runtime behavior or suppression changed. The existing failing evidence is `/tmp/help-pt-br-help-typecheck-final.log`.

Fresh `npm run typecheck` exited 0: 63 files, 0 errors, 0 warnings, 21 existing hints. Log: `/tmp/help-pt-br-task18-typecheck.log`.

Focused archive tests under Vitest's default 5000ms each timed out under concurrent machine load; no assertion failure was reported. All five affected names: `Showing the first X of Y entries`, `This file isn't a valid zip`, `Showing the first 200,000 characters. Download the file to see the rest.`, `Too large to preview inline (size)`, and `This file isn't a valid disk image` (all under `renders the complete archive catalog with documented simple arguments:`). Each took 7–20 seconds of actual CLI work. No code timeout changes were made.

Reran `npm test -- --run test/translate-help-portuguese.test.ts -t 'complete archive catalog with documented simple arguments' --testTimeout 120000`: exit0, 5 passed, 48 skipped (53 tests), duration38.67s. Own session21626 completed. Typecheck session1087 completed. Default-timeout focused session64947 completed with the five timeouts described above. All local test sessions are now closed.

## Task18 review fix round 1

Read Important1 in the independent review completely and verified the actual runtime behavior in `apps/web/src/i18n/translator.ts` and `apps/web/src/i18n/icu.ts`. `makeT` parses the complete selected message and catches parser errors before falling back to English. A valid raw Portuguese first sentence therefore does not establish the actual rendered lead if its remainder fails parsing.

Before modifying production, added an isolated actual CLI test using the actual selected source entry, copied actual caller, and copied catalogs. Mutating only the copied Portuguese target to `Só visualização. {isFolder, select, true {a pasta} other {o arquivo}` reproduced the review failure: assembly returned0 instead of rejecting. Command: `npm test -- --run test/translate-help-portuguese.test.ts -t 'trigger runtime parse fallback' --testTimeout 120000 --maxWorkers 2`. Result: exit1, 1 failed, 53 skipped (54 total), with `target: {isFolder, select, true {a pasta} other {o arquivo}: expected +0 not to be +0`.

The implementation now lazily imports the actual pure runtime `parseIcu` directly from `apps/web/src/i18n/icu.ts` under the repository's Node22 environment. Both complete selected English and target messages must parse successfully before their independently validated plain first sentences can be used. No ICU branch is selected, evaluated, translated or rendered. The strict caller/helper/binding/bold proof and pre-write rejection order remain. The actual parser bytes are also included in opted-in rendered-lead checker evidence so parser changes cannot silently reuse stale checker validation. Non-opted hashes remain unchanged. Isolated caller fixtures now copy the actual parser dependency; canonical files are untouched.

The new regression tests both selected languages against six parser failures, including missing nested braces, balanced braces with missing ICU grammar separators, missing branch braces, and stray closing braces. It restores both actual valid nested-select messages and confirms the exact `**Só visualização.**` value. Existing strict-caller, plain-lead, artifact atomicity and freshness tests remain, with a new parser-evidence freshness check. The report's prior overstatement about comment-only drift requiring a linguistic reread is corrected above.

GREEN command: `npm test -- --run test/translate-help-portuguese.test.ts -t 'ShareModal' --testTimeout 120000 --maxWorkers 2`. Result: exit0, 9 passed, 45 skipped (54 total), duration91.89s. This covers the actual nested-message positive, both no-argument leads, strict caller mutations, independent plain-prefix negatives, all new complete-message parse negatives, artifact atomicity, caller/parser/catalog freshness and non-opted behavior.

Final `node --check apps/help/scripts/translate-help.mjs` and scoped `git diff --check -- apps/help/scripts/translate-help.mjs apps/help/test/translate-help-portuguese.test.ts` exited0. A fresh Help typecheck is running (session51762; log `/tmp/help-pt-br-task18-r1-typecheck.log`). No commit, canonical file edit, deployment, push, merge, or agent dispatch occurred. Root retains scoped rereview and final full-suite ownership.

Root final verification: npm --prefix apps/help run prepare:content then npm --prefix apps/help test -- --testTimeout=120000 --maxWorkers=2 passed355/355tests,22files,586.24s exit0. Log /tmp/help-pt-br-final-help-tests.log. Includes final54Portuguese cases and whole productiondist/catalog checks at787draftscope. Current Help typecheck63files0errors0warnings21hints passed afterround1; rawprotection3948andoriginal207terms unchanged immediatelybeforecode-onlycommit, syntax/diff0. FreshindependentreviewImportant1closedwithactualregressionproof. Finalcopy-onlyterminologyfixes remainseparatecontrollerworkflow, no claimnativeapproval/publication.
