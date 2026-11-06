### Spec Compliance

- ❌ Issues found: newline-shaped literal prefixes are not fully rejected. `apps/help/scripts/translate-help.mjs:207` excludes LF only; CR and Unicode line separators remain accepted and can appear in emitted labels. This fails the binding newline-shape rejection requirement.
- ✅ The change is confined to the two owned files. Explicit `part: "prefix"`, omitted-part full-label behavior, same named trailing argument, exact English prefix matching, Portuguese punctuation, existing provenance/kind checks, and English-only conflict handling are implemented at `apps/help/scripts/translate-help.mjs:204–225`.
- ⚠️ Cannot verify from this diff: actual author-side annotation/application, all 787 article and 285 UI completion requirements, exact-text independent reviews, and frozen release evidence. These belong to root follow-up; this diff makes no native approval claim. Raw-sidecar/resolved-assembly hashing implementation is unchanged and outside the visible change; the added status assertion covers stale raw-sidecar evidence at `apps/help/test/translate-help-portuguese.test.ts:164–165`.

### Strengths

- The actual canonical mapping is correct: web English `Joined {wJoined_at}` at `packages/i18n/web/en.catalog.json:37623`, Portuguese `Entrada: {wJoined_at}` at `packages/i18n/web/pt-BR.json:2865`, and the actual component call at `apps/web/src/pages/profile/workspaces.tsx:42` agree. The new value preserves the colon at `apps/help/scripts/translate-help.mjs:217`.
- The real-guide regression exercises the CLI and verifies unchanged batch/template/sourceHash, exact `**Entrada:**`, stale sidecar evidence, rejected annotations without target replacement, and baseline restoration at `apps/help/test/translate-help-portuguese.test.ts:147–173`.
- Isolated catalog copies exercise mismatched arguments, substrings, ICU, multiple arguments, nontrailing arguments, final LF, empty prefixes, and numeric arguments without changing canonical catalogs at `apps/help/test/translate-help-portuguese.test.ts:185–205`.
- Provenance, shape and annotation-conflict failures precede persistent assembly/target/article writes at `apps/help/scripts/translate-help.mjs:214–241`.

### Issues

#### Critical (Must Fix)

- None found.

#### Important (Should Fix)

- `apps/help/scripts/translate-help.mjs:207`: `[^{}\n]+` accepts CR (`\r`), U+2028 and U+2029 inside the purported single-line literal prefix. With canonical English `Joined {wJoined_at}`, Portuguese `Entrada:\rTexto {wJoined_at}` satisfies the exact new validation predicate and produces `**Entrada:\rTexto**`; a malformed catalog shape therefore reaches article/target writing instead of rejecting. Explicitly exclude all line terminators in both template prefixes, and add cases with interior CR and Unicode separators to the existing isolated-catalog regression (`apps/help/test/translate-help-portuguese.test.ts:193`). The existing final-LF cases do not cover this gap.

#### Minor (Nice to Have)

- None found.

### Assessment

**Task quality:** Needs fixes.

**Reasoning:** The narrowly scoped implementation correctly fixes the real catalog prefix and retains the existing annotation machinery, with meaningful CLI regression coverage. The explicit malformed-newline rejection requirement remains incomplete and should be closed before this task passes.

**Checks performed:** Read the supplied full diff once and compared it with the brief and report. Named risk: actual same-platform catalog/source provenance; checked only the joined-date key in the web catalogs and component. Named risk: ordering of validation versus writes; the diff ended mid-`assemble`, so read only `translate-help.mjs:218–270` to complete that function segment. Named risk: line-terminator acceptance absent from reported cases; focused Node checks of the exact new regex/predicate confirmed final LF rejection but interior CR/U+2028 acceptance, including `{ "accepted": true, "value": "**Entrada:\rTexto**" }`. No reported suites were rerun, no git commands were run, and no checkout files were changed except this requested review artifact.
