# Task13 independent code review

Reviewed the uncommitted changes in `apps/help/scripts/translate-help.mjs` and `apps/help/test/translate-help-portuguese.test.ts` against `6dc6c7c56`, using `task13/brief.md` as the requirement. Also inspected the surrounding annotation validation, actual mobile caller, and canonical mobile catalog entry.

No Critical, Important, or Minor issues found.

The new opt-in branch requires one documentary terminal Unicode ellipsis or three ASCII dots, compares complete plain English bases exactly, rejects repeated terminal punctuation and invalid literal content, and preserves the complete actual Portuguese label. Existing provenance, occurrence, duplicate, conflict, expanded-budget, and pre-write validation remain in the shared path. Default annotation behavior remains unchanged.

Independent validation: `npx vitest run test/translate-help-portuguese.test.ts -t 'documentary ellipsis'` from `apps/help` passed: 3 tests passed, 34 skipped. The focused cases exercise Unicode/ASCII documentary forms, actual English punctuation variants, unchanged target copying, screenshot preservation, annotation removal, invalid literals, provenance, conflicts, duplicate tokens, budget failure, and unchanged artifacts on rejection.

Assessment: approved for Task13 scope.

## Final diff re-review

Re-inspected both final diffs after the coordinator reported five prior Task11/12 fixture assertion failures. The test regression came from an incidental fixture edit; the entire pre-existing test-file prefix is now restored verbatim to HEAD. The final test diff consists only of the 23 appended Task13 lines, and the production diff is unchanged from the reviewed implementation. No issues remain in the final diff. Full-suite rerun is owned by the coordinator; no full-suite success is asserted here.
