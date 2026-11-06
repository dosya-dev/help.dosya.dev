# Task12: verified catalog-valued simple argument

Technical extension under authorized full BR translation. Actual archive heading uses common.label.thisFileIsnTAValidNoun with noun=tr(common.label.diskImage) from SAME archive-viewer caller. EN disk image; BR Imagem de disco (capitalization exact). No manual/invented noun or English override.

Extend simple-arguments value with exact object {surface:'web',catalogKey:'common.label.diskImage',sourceFile:'apps/web/src/components/archive-viewer/archive-viewer.tsx'}. Require exactly these3keys, same surface/sourceFile as parent annotation, actual nested key uses provenance and presence in caller source, complete plain EN/BR messages without arguments/ICU/markup/control/path. Resolve complete EN and target values separately inside complete parent templates; existing equality/budgets/atomic checks remain. No recursion/nested dynamic templates/cross-surface or cross-caller fallback. Numeric/ASCII modes unchanged.

Alternative invented local noun violates catalog; default English mismatches actual BR; generic recursive ICU rendering unnecessary. Narrow same-caller literal reference is builder choice.

Modify translate-help.mjs and translate-help-portuguese.test.ts only. Genuine realcatalog positive RED, invalid reference/object/provenance/literal/atomic cases; minimal implementation; focusedGREEN +fullHelp test suite +syntax/diff; fresh independent read-only review/fixes; local code-onlycommit. Then release held archive-preview-troubleshoot21 through normal two AI passes/nativepending.

Review focus: borrowing unrelated labels despite English equality; extra object keys mixingnumber/reference; unsafe or parameterized nestedmessages; missing actual caller key despite fabricated catalog use; source/batch/checkedartifacts mutated on rejection. RealisolatedCLI tests.
