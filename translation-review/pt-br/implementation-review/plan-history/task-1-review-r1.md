### Finding Verdicts

- **Expanded target budgets were not enforced after restoring protected values** — **ADDRESSED**. `apps/help/scripts/translate-help.mjs:175` restores every valid target with the current assembly and complete output results; `:177` rejects `expanded.length > s.max`, explicitly using UTF-16 code units and accepting equality. Assembly passes the assembly object to this verifier at `:225`, throws on rejection, and only then writes translation Markdown (`:231`) and target-review artifacts (`:232`). The selftest caller also supplies assembly (`:364`).
- **Regression evidence** — `apps/help/test/translate-help-portuguese.test.ts:147` uses real temporary CLI fixtures: a masked 76-unit field expands to 82 against max 80; both ordinary letters and astral emoji are rejected before either artifact exists; exact expanded 80 succeeds; another invalid rewrite preserves both existing artifacts byte-for-byte. These assertions directly cover the original 229/228 escape mechanism.

### New Breakage in the Fix Diff

- None found. The expanded check runs only after existing field/token validation passes, so malformed inputs still reject before translation/target writes. The fix does not alter extraction, source budgets, token generation, catalog labels or publication behavior.

### Out-of-Scope Observations

- None added. The original two Minor findings remain explicitly deferred by the controller and were not re-reviewed in this fix round.

### Verdict

**Fix round:** All findings addressed, no new Critical/Important breakage.

- **Checks:** read the same brief, appended fix report and complete `f7b3008d2..887cdcf16` fix diff once. Inspected the cited existing logs without rerunning tests: `/tmp/help-pt-br-task1-expanded-budget-red.log` records the expected pre-fix erroneous exit-0 failure; `/tmp/help-pt-br-task1-expanded-budget-green.log` records the focused command with 1 passed / 10 skipped; `/tmp/help-pt-br-task1-expanded-budget-affected.log` records both named translator files with 27/27 passed in 47.52 seconds. No source files, git state, authored copy or review evidence were changed; this report is the only write.
