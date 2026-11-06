# Task 11: exact archive catalog arguments

Technical extension within authorized full EN→pt-BR help translation. User explicitly asked to proceed/build; no new product/scope/release decision.

Problem: canonical archive documentary labels render complete actual simple catalog messages with explicit values (`entryCount=X,totalEntries=Y` or `noun=zip`). Existing annotation accepts named bracket arguments only, leaving real BR messages inaccessible. Do not edit canonical EN/extracted packets/catalogs, invent a target or override real BR UI with English.

Approach: add occurrence annotation `part: "simple-arguments", arguments: {entryCount:"X",totalEntries:"Y"}` (or noun:zip). Render COMPLETE exact EN and BR templates with the same values. Source rendering MUST equal complete canonical bold documentary source. Existing sourceFile/uses/key/token/kind/reason, duplicate/conflict, budget and atomic-artifact guards remain active. Limit to1–2 unique simple named arguments, exact same argument set in both messages, ASCII alphanumeric values1–16chars; no unknown/missing/duplicate args, nested or formatted ICU, quoting, controls, markup or paths. Plain contraction isn't is allowed; ICU quoted arguments/doubled apostrophes rejected. Targets retain exact catalog wording/case, not slices. Full source and batch unchanged; removing annotation restores defaults.

Alternatives considered: English override contradicts actual BR catalog; editing canonical docs or packets violates protected inputs; generic ICU rendering is broader than these cases. Builder choice: narrow complete simple-template rendering.

Files: apps/help/scripts/translate-help.mjs; apps/help/test/translate-help-portuguese.test.ts. No dependencies/runtime/UI changes.

Review focus: partial-source acceptance; mismatched/missing/extra/repeated args and prototype properties; nested ICU or quote ambiguity; unsafe rendered markup/controls; incorrect provenance or mutation before failure. All get real isolated CLI tests and literal output expectations.

Execution: write real CLI positives and invalid-input/atomic tests; observe positive RED because unsupported part; minimal implementation; focused GREEN then entire Help suite (oneworker60sec tests); node syntax/diff checks; fresh independent code review/fix loop; code-only local commit. Then annotate held archive occurrences, strict checker and normal independent translation passes. No publication/native approval.

Before implementation, actual next flow revealed two necessary strict variants: explicit `{number:200000}` safe nonnegative integer argument renders via Intl.NumberFormat(en-US/target) matching actual formatNumber; reject other nested objects/floats/nonfinite/negative/unsafe integers. Optional sourceTerminalPeriod:'omitted' permits ONLY one final non-ellipsis EN catalog period absent from documentary source; target retains COMPLETE exact message and terminal period. No other punctuation normalization. Add real numeric and period-positive RED tests and negative option/number/partial-source guards.
