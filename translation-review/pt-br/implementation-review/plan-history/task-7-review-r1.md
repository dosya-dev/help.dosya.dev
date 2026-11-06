### Finding Verdicts

- **Raw brace scanning mistook ICU select branch bodies for simple named arguments** — **ADDRESSED**. `apps/help/scripts/translate-help.mjs:243–272` now consumes argument headers and branch containers separately, recursively visiting only branch contents as message text. A branch body containing bare `failed` is consumed as literal text, while a nested `{failed}` reaches the argument parser. Actual requested-name nodes are counted at lines 245–246; a single exact simple node is required at line 273, and its end offset selects the suffix at line 274. The parameterized real-CLI regression independently substitutes the exact English and Portuguese review adversaries, first verifies genuine nested `{failed}` still produces `**falharam**`, then requires rejection and byte-identical assembly/draft/target artifacts at `apps/help/test/translate-help-portuguese.test.ts:282–294`.
- **Minor partitioned affected-test validation limitation** — **ADDRESSED** by the retained combined affected log `/tmp/help-pt-br-task7-fix-r1-affected.log`: **35/35 tests passed in two files**, with no timeout, cleanup noise, assertion failure or warning. Historical timeout-red evidence remains accurately documented.

### New Breakage in the Fix Diff

- None. The fix rejects unsupported/malformed structures, duplicate selectors and missing `other` conservatively at `apps/help/scripts/translate-help.mjs:250–273`. Both canonical sides retain the shared selector; quote/escape and suffix line-terminator checks remain at lines 238 and 275. Path/full/prefix/leading-status and outer provenance logic are outside the production fix.

### Out-of-Scope Observations

- None. Actual mobile annotations remain root-owned and held pending this code review; no copy/native approval is implied.

### Verdict

**Fix round:** All findings addressed, no new Critical/Important breakage.

**Checks:** Read the scoped re-review instructions, brief, appended report and full fix diff once. Inspected all three retained raw logs: `/tmp/help-pt-br-task7-fix-r1-red.log` shows both real-CLI adversaries incorrectly accepted before the fix; `/tmp/help-pt-br-task7-fix-r1-focused-green.log` shows **4 passed / 15 skipped** afterward; `/tmp/help-pt-br-task7-fix-r1-affected.log` shows the clean **35/35** combined result. No tests or git commands were rerun, and no source/catalog/copy/proof files were edited; only this requested review artifact was written.
