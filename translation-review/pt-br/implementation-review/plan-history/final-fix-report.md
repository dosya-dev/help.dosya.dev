# Final review fix wave

Implemented both Important tooling findings together against base `2cd982cd00ce113af55448fffb51896fde5cb6b1`. Ready for the root's scoped re-review and broader verification.

## Actual scope

- `apps/help/scripts/translate-help.mjs`: lazily compile the actual canonical `apps/web/src/i18n/icu.ts` with the already-declared TypeScript dependency and load its JavaScript as a data-URL ES module. The complete source and target messages still use that parser without formatting/selecting any branch. Existing raw parser/caller/catalog evidence hashing is unchanged. No dependency or Node engine change.
- The same script now validates every ORIGINAL whole-article mono entry before focused maps are merged: non-null non-array object, nonempty string `text`, boolean `changed`, and nonempty string `why` for rewrites. It does not require `why` for unchanged entries, equality to the later final text, or an original-entry final length budget.
- `apps/help/test/translate-help-portuguese.test.ts`: actual isolated CLI assembly with `--no-experimental-strip-types`; eleven malformed original-entry shapes followed by valid focused replacements; rejection without review-status mutation; valid earlier rewrite/later correction including an earlier over-budget rewrite and unchanged entries without `why`.
- This report. No legacy test fixture edits were needed. No article, glossary, proof, source catalog, approval, package, or engine edits. No agents, commit, full suite, build, deploy, push, or merge.

## RED before production changes

From `apps/help`:

```sh
npm test -- --maxWorkers=2 --testTimeout=120000 test/translate-help-portuguese.test.ts -t 'without native TypeScript loading|original fluency'
```

Exit **1**, Vitest v4.1.11, Node v22.20.0:

```text
Test Files  1 failed (1)
     Tests  12 failed | 1 passed | 54 skipped (67)
  Duration  9.90s
```

The assembly test failed with `ERR_UNKNOWN_FILE_EXTENSION` for the actual copied `apps/web/src/i18n/icu.ts`, expected exit 0 / received 1. All eleven invalid-entry cases failed because `record-reviews` returned exit 0 instead of rejecting: `{}`, `null`, array, empty/blank/nonstring text, missing/nonboolean changed, and missing/blank/nonstring rewrite explanation. The valid original rewrite/later correction test already passed. These were real CLI runs in disposable fixtures, not an evaluated copy of the validation block.

An initial attempted invocation from the repository root using `npm test --workspace apps/help -- ...` exited 1 with `No workspaces found`; it did not run tests or supply RED evidence. All test evidence above and below uses the corrected `apps/help` working directory.

## GREEN and compatibility

After the minimal translator changes, the exact selected command above exited **0**:

```text
Test Files  1 passed (1)
     Tests  13 passed | 54 skipped (67)
  Duration  10.56s
```

Then ran both relevant CLI files, from `apps/help`:

```sh
npm test -- --maxWorkers=2 --testTimeout=120000 test/translate-help-portuguese.test.ts test/translate-help.test.ts
```

Exit **0**:

```text
Test Files  2 passed (2)
     Tests  83 passed (83)
  Start at  17:24:18
  Duration  129.05s (transform 124ms, setup 0ms, import 147ms, tests 135.88s, environment 0ms)
```

This includes existing valid nested-ICU leads, complete malformed-message rejection and atomicity, caller/renderer drift, parser/caller/catalog freshness, unrelated-evidence exclusion, full first-pass completeness, bilingual coverage, and legacy review/apply behavior. No failures or warnings were emitted.

From the worktree root:

```sh
node --check apps/help/scripts/translate-help.mjs
git diff --check
git status --short --untracked-files=all
```

The first two commands independently exited **0**, no output. Status exited **0**, showing only:

```text
 M apps/help/scripts/translate-help.mjs
 M apps/help/test/translate-help-portuguese.test.ts
```

The plan workspace/report is ignored by Git. Current translated text and evidence were untouched. Runtime regression evidence uses Node 22.20 with native TypeScript stripping explicitly disabled; no separate Node 22.12 binary was installed or claimed tested. Full Help verification and the one scoped re-review remain with the root as instructed.

Root current-corpus compatibility: reran canonical record-reviews for ALL787actualarticles through the stricter original-entry guard;787/787 passed,0stalecheckerrefreshes,allfinaltarget/out/Markdownhashesunchanged,allnativepending/draft;52seconds exit0. Log/tmp/help-pt-br-final-record-after-fix.log and final-canonical-record-audit.json. Only thattechnicalaudit'stimingmetadatachanged; no actualreview-status/corpus/proof artifactschanged. RootfullsuiteandfreshHelp typecheck underway.

Root full Help verification after fixes: npm --prefix apps/help test -- --testTimeout=120000 --maxWorkers=2 passed368/368tests in22files188.80seconds exit0. Log/tmp/help-pt-br-final-fix-full-tests.log. This is the final fullsuite, superseding355test count. Source/corpusbytesunchangedexceptCLI+coveringtest andcanonical-auditelapsedtimingmetadata.

Root fresh Help typecheck after fixes: npm --prefix apps/help run typecheck passed63files,0errors,0warnings,21hints exit0. Log/tmp/help-pt-br-final-fix-typecheck.log. Full368/368 andcurrentcorpus787/787arebothGREEN; no article/proof/glossary/approvalbyteschanged. Readyforonescopedrereview.
