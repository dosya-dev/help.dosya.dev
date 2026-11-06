### Task 6: Provenance for leading status segments

Root cause: family-plan names **Invited**, a literal leading segment of the actual family-card ICU message. The generic same-spelled catalog match incorrectly gives **Convidados**; the correct BR segment is **Convite enviado**. Existing single-trailing-argument prefix support correctly rejects this ICU shape.

Files: apps/help/scripts/translate-help.mjs and apps/help/test/translate-help-portuguese.test.ts only. Add explicit part: leading-status for the whole nonempty literal segment before the first exact ` · ` delimiter in BOTH canonical catalog values. Require a nonempty remainder, no braces or line separators anywhere in the leading segment, exact sourceValue/actual source-file/key/uses provenance; reject substring or alternate segment selection and invalid shapes before target/draft writes. Do not translate the ICU remainder. Keep screenshot exclusions, full-label and prefix semantics, English conflicts, raw sidecar freshness and removal restoration.

Real family-plan RED regression, minimal implementation, GREEN affected translator suite, independent code review and fix loop before applying actual annotation. Protected English, catalogs, extraction/token shapes and glossary unchanged.
