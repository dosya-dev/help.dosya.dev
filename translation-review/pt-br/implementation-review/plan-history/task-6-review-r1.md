### Finding Verdicts

- **Parser could skip the first exact delimiter, leak remainder text into the label, and reject a valid whitespace-leading nonempty remainder** — **ADDRESSED**. `apps/help/scripts/translate-help.mjs:213–215` fixes the boundary with `indexOf(' · ')`, slices it once, and validates the segment and remainder independently. It cannot search a later delimiter. Both canonical values use the parser at lines 217–218; only its literal segment is emitted at line 228. The real CLI regression tests the exact adversarial repeated-delimiter value on both source and target sides, plus both whitespace-leading nonempty remainder cases, at `apps/help/test/translate-help-portuguese.test.ts:258–265`. Whitespace-only remainders reject without replacing the draft or target at lines 250–254.

### New Breakage in the Fix Diff

- None. The fix retains segment brace/line-terminator/outer-whitespace rejection at `apps/help/scripts/translate-help.mjs:215`, keeps string guards on both parser calls at lines 217–218, and leaves the full-label/prefix/provenance validation paths intact at lines 221–226.

### Out-of-Scope Observations

- None. Root still owns actual family-plan annotation/application and the completed full Help run at the previous HEAD.

### Verdict

**Fix round:** All findings addressed, no new Critical/Important breakage.

**Checks:** Read the scoped re-review instructions, brief, appended fix report and entire fix diff once. The report identifies the exact real CLI RED assertion (wrong remainder-bearing label), covering GREEN (**3 passed, 11 skipped**), affected translator GREEN (**30/30 in two files**) and clean syntax/diff checks. The new regression assertions exercise the reported defect and preserve exact article/target bytes. No suites or git commands were rerun, and no code, copy, canonical inputs or frozen proof were changed; only this requested review artifact was written.
