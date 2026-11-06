- **Undeclared native TypeScript loading floor** — **ADDRESSED**. `apps/help/scripts/translate-help.mjs:31`–38 lazily reads the actual canonical parser source, transpiles it with the existing TypeScript dependency, and imports JavaScript through a data URL. No `.ts` module is passed to Node's loader. The parser is pure and has no relative imports; ES2022 output is supported throughout the declared Node 22 range. `apps/help/scripts/translate-help.mjs:501`–511 still parses each complete source/target message through that grammar without formatting or selecting branches. Raw caller/parser/catalog binding remains at `apps/help/scripts/translate-help.mjs:322`. The real isolated CLI regression at `apps/help/test/translate-help-portuguese.test.ts:128`–136 passes `--no-experimental-strip-types`, copies the actual parser/caller, assembles the actual nested-ICU catalog message, and checks the protected value, target snapshot, and Markdown output.

- **Malformed initial fluency entry concealed by a later focused pass** — **ADDRESSED**. `apps/help/scripts/translate-help.mjs:653`–656 validates each original entry before focused maps are merged at line 657: non-null non-array object, nonempty string text, boolean changed, and nonempty string why when changed is true. Later replacement cannot conceal an invalid original. Unchanged entries may omit why; the guard adds no original-entry length limit or equality requirement against later final text. `apps/help/test/translate-help-portuguese.test.ts:252`–268 exercises eleven malformed original shapes through the real CLI with valid focused replacements and verifies review-status bytes remain unchanged after rejection. Lines 269–277 accept a genuine earlier rewrite that differs from final text and exceeds its final budget, with unchanged entries omitting why.

## New Breakage in the Fix Diff

- **None.** Reviewed the supplied `2cd982cd00ce113af55448fffb51896fde5cb6b1` → `910efdc7e` diff: two files, 52 insertions and 3 deletions. The loader changes only the rendered-lead import mechanism; the original-entry guard precedes acceptance writes. Fixture Node arguments default to an empty list, preserving existing test invocations.

## Checks

- Read `re-review-prompt.md`, the fix brief, original review, implementer fix report, and the supplied fix diff once; inspected directly relevant source, parser, dependency declarations, and test context. No Git commands, test-suite reruns, actual-corpus assembly, or source/index/HEAD mutations were performed.
- The fix report names the actual selected CLI regression command and records **12 failed / 1 passed before**, then **13 passed after**, followed by **83/83 across both CLI files**. The added tests and production changes substantiate those reported outcomes; these are implementer-recorded runs, not reviewer reruns.
- Inspected `/tmp/help-pt-br-final-fix-full-tests.log`: **22 test files passed, 368 tests passed, 188.80s**. Inspected `/tmp/help-pt-br-final-fix-typecheck.log`: **63 files, 0 errors, 0 warnings, 21 hints**. Inspected `/tmp/help-pt-br-final-record-after-fix.log`: **787 recorded, allPassed true, 52 seconds, 0 stale checker refreshes**. These are existing root verification logs, not reviewer reruns. The root's byte-preservation audit remains reported evidence; this scoped review did not independently rehash the corpus.
- No specific unanswered doubt required a focused test. The only file written by this re-review is this report.

## Out-of-Scope Observations

- **None.** No whole-branch re-review or new judgment of native fluency, human approvals, publication, or deployment.

## Verdict

- **Fix round: All findings addressed, no new Critical/Important breakage.** No open findings from this scoped fix round.
