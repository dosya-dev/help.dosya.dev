# Brazilian Portuguese Help Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans for implementation; article/interface copy follows the more specific dosya-translate review workflow.

**Goal:** Complete 787 directly EN→pt-BR article drafts and 285 reviewed Help interface strings, with `/pt-br` development routes and SEO-ready locale infrastructure.

**Architecture:** Preserve the existing Astro Help/content pipeline. Separate Help identifier `pt-br` from language/catalog/checker identifier `pt-BR`; add locale-isolated API/admin support. Published languages remain unchanged.

**Tech Stack:** Astro, TypeScript, Node scripts, SQLite migration tests, Vitest.

**Spec:** `docs/superpowers/specs/2026-11-01-help-portuguese-design.md`.

## Global Constraints

- All 787 articles and all 285 interface strings are required; drafts only, English default.
- Use the four skill inputs, actual same-platform catalog labels, source-blind fluency review, separate whole bilingual review, exact final review evidence and the canonical checker.
- Portuguese identifiers: internal locale/path `pt-br`; catalogs/glossary/checker/HTML/hreflang `pt-BR`; Open Graph `pt_BR`; 30% expansion budget.
- Protect existing article languages, canonical app catalogs and release approvals; no production requests, deployment, push, merge or invented approval.
- Each worker owns exclusive files. New glossary decisions are locked and appended in the same authoring run. Preserve executable bytes, sourceValue, figures, placeholder semantics and complete source round trips.

## Review Focus

- Regional identifier confusion: route/API `pt-br` must resolve to pt-BR guidance and metadata without mixing pt-PT vocabulary.
- Draft leaks: development navigation and fragments work while production HTML/search/sitemap/discovery/history/picker omit drafts.
- Review staleness: protected-label/assembly changes cannot receive acceptance against a different saved page.
- Code examples and image alternatives: indented/fenced code is immutable; full figures retain separately reviewed alt text.
- Populated migrations: every published language and its child rows/indexes/triggers survive the added locale.

### Task 1: Portuguese locale and translation infrastructure

**Files:** Help locale/layout/content/build/SEO/search/localized-link scripts and matching tests; `apps/help/scripts/translate-help.mjs` and its tests/package dependency declarations; API Help locale types/new locale migration and populated test; admin Help picker/tests. Do not edit existing article copy, app catalogs, Portuguese glossary, or root-authored pt-br interface content.

- [x] Write failing regression tests for each Review Focus condition using real temporary fixtures and a populated in-memory migration database.
- [x] Implement pt-br routing/locale isolation and tag mapping, complete draft exclusions, accent-aware search and development article/fragment links. Default published locale behavior remains unchanged.
- [x] Extend contextual extraction/assembly/review tooling to pt-br using pt-BR inputs and 30% budgets. Preserve full English round trips, immutable code and expanded lengths; record only genuine complete exact-text reviews with current raw hashes and assembly/checker inputs.
- [x] Run targeted red→green tests and report readiness of extraction early; root extracts the actual corpus only after tooling is stable.
- [x] Independent code/spec review, then correct concrete findings and rerun affected checks.

### Task 2: English inventory and Brazilian Portuguese authoring

**Files:** `apps/help/translation-review/pt-br/`, `apps/help/src/content/translations/pt-br/`, `apps/help/src/data/locales/pt-br.json`, target glossary and task progress ledger.

- [x] Inventory/hash all 787 English sources, protected published locales/catalogs/approvals, all 285 current English UI sources and the four guidance inputs.
- [x] Extract article batches; author each complete article or interface flow directly from English and actual UI context. Append scoped term decisions under a file lock. Record source defects separately.
- [x] Track author ownership and frozen batches without counting checker success as independent acceptance. All categories remain required until actual completion.

### Task 3: Independent linguistic review and native packets

**Files:** Article/flow target-only snapshots, authentic mono maps, expanded reviewer pairs, frozen raw hashes, full meaning coverage/reports and native packets under the Portuguese review directory.

- [x] Dispatch clean-context target-only fluency reviewers; apply accepted rewrites while preserving scoped terms/UI/code/lengths and matching embedded/separate alts.
- [x] Dispatch different bilingual reviewers for every whole article/flow. Fix every real drift; repeat both passes on changed text and reread the complete affected article before final acceptance.
- [x] Run canonical checkers until zero errors and no unexplained warnings; retain precise scope notes and raw input/source/final-text evidence.
- [x] Generate first article and interface native review packets. Native human approval remains pending and does not become AI approval.

### Task 4: Complete-corpus verification and handoff

**Files:** Final evidence/progress reports and review index in `apps/help/translation-review/pt-br/`.

- [x] Prove all 787 article names/20k+ fields and all 285 UI keys are covered by current complete genuine reviews; verify protected inputs and exact source/body/code/alt preservation.
- [x] Build production, run full Help tests/typecheck, API migration/locale tests and admin tests; verify draft exclusions. Compare any existing release-gate failures with unchanged baseline without changing approvals.
- [x] Build an isolated published fixture for lang/canonical/hreflang/x-default/OG/JSON-LD/search/sitemap checks and verify actual development draft links/fragments.
- [x] Update progress and native packet index; mark this draft translation objective complete only after full-scope evidence is current.

### Task 5: Catalog label prefixes discovered during authoring

**Files:** `apps/help/scripts/translate-help.mjs`, `apps/help/test/translate-help-portuguese.test.ts`. Do not mutate root-authored batches/results/sidecars/glossary or canonical inputs.

- [x] Reproduce account-workspaces protected keep00044: English documentation **Joined** is only the literal prefix of actual web `profile.label.joinedWjoinedAt` = `Joined {wJoined_at}`. Actual Portuguese catalog is `Entrada: {wJoined_at}`, shown by `apps/web/src/pages/profile/workspaces.tsx`; current generic **Entrou em** is the wrong visible label.
- [x] Extend validated catalog annotations with explicit `part: "prefix"`, retaining full-label default. Accept a prefix only when the complete canonical English and Portuguese templates each consist of a nonempty literal prefix followed by the same single named trailing interpolation, and the exact documented source label equals the English literal prefix. Emit only the Portuguese literal prefix, retaining punctuation (`**Entrada:**`). Keep catalog-key/source-file/uses/sourceValue validation and existing screenshot/English-only conflict protections.
- [x] Reject wrong literal, different variable, arbitrary substring, multi-placeholder/ICU shapes and invalid part values before target artifacts change. Removing an annotation restores baseline. Raw sidecar and resolved assembly changes remain bound by existing freshness guards.
- [x] Write failing real-catalog regression first, implement only this fix, verify existing full/template annotation regressions plus affected translator tests, and commit only owned files. Existing 787 extracted field/token/source/template shapes stay unchanged.
- [x] Independent task review; root applies the actual annotation and continues the held article. No publication or source/catalog writes.

### Task 6: Provenance for leading status segments

Root cause: family-plan names **Invited**, a literal leading segment of the actual family-card ICU message. The generic same-spelled catalog match incorrectly gives **Convidados**; the correct BR segment is **Convite enviado**. Existing single-trailing-argument prefix support correctly rejects this ICU shape.

Files: apps/help/scripts/translate-help.mjs and apps/help/test/translate-help-portuguese.test.ts only. Add explicit part: leading-status for the whole nonempty literal segment before the first exact ` · ` delimiter in BOTH canonical catalog values. Require a nonempty remainder, no braces or line separators anywhere in the leading segment, exact sourceValue/actual source-file/key/uses provenance; reject substring or alternate segment selection and invalid shapes before target/draft writes. Do not translate the ICU remainder. Keep screenshot exclusions, full-label and prefix semantics, English conflicts, raw sidecar freshness and removal restoration.

Real family-plan RED regression, minimal implementation, GREEN affected translator suite, independent code review and fix loop before applying actual annotation. Protected English, catalogs, extraction/token shapes and glossary unchanged.

### Task 7: Actual mobile label provenance for template fragments and paths

Root cause from actual mobile-change-phone: keep00035 source **backed up** generic **Com backup**, keep00036 **failed** generic **Falhou**. Actual mobile backup.status.uploadedBackedUpHasDedupedSelectTrueDedupedAlreadyBackedUpOtherHasFailedSelectTrue in apps/mobile/src/backup/ui/ActivityFeed.tsx renders `{uploaded} backed up...{failed} failed` and BR `{uploaded} com backup...{failed} falharam`. Also Settings on mobile is settings.heading.settings = Ajustes, unlike generic web Configurações; composite protected **Settings → Backup** / **Settings → Sign out** currently inherit wrong generic prefix. Source/token shape and catalogs must not change.

Files owned: apps/help/scripts/translate-help.mjs and apps/help/test/translate-help-portuguese.test.ts only. Extend occurrence-specific .catalog-ui-labels annotations, preserving all existing modes/provenance/raw hashes/exclusion/removal guards.

- Add explicit part: argument-suffix with argument: uploaded or failed. From canonical EN and PT, select the entire nonempty literal immediately after the SAME unique simple named interpolation, stopping at the next ICU brace or message end. Exact documented source label must equal trimmed EN literal; emit trimmed PT literal byte exact. Reject invalid argument identifiers, missing/duplicate argument occurrences, arbitrary substring, empty or multiline literals, ICU argument expressions instead of simple interpolation, escaped/quoted pseudo-interpolations (use actual parser if needed, or conservatively reject ICU quote syntax). Keep ICU tail unchanged. Existing actual sourceFile/key/uses provenance mandatory. Source here lowercase matches exactly, no casefold needed.
- Add explicit part: path with segments [{surface,catalogKey,sourceFile},...]. Outer token/sourceValue/reason identify exact protected path occurrence. Require at least two nonempty complete single-line literal canonical EN/PT labels with no interpolation/braces/Markdown/path arrows; exact EN labels joined by ` → ` equal documented sourceValue inside bold. Emit actual PT labels joined with same arrow. Verify same-platform actual source/key/uses for EVERY segment. Do not accept arbitrary substring/full-template/invalid segment or token. Default full/prefix/leading-status annotation branches unchanged. English-only conflicts and screenshot token exclusions still reject. Duplicate tokens fail. Removing annotations restores generic defaults.
- Use real mobile-change-phone CLI fixture and actual canonical labels for RED→GREEN first, then isolated invalid shapes including duplicates/quotes/line separators/path bad provenance/mismatched source sourceValue/English conflicts. Ensure no target/draft artifacts change on rejection and extraction batch/template/sourceHash remain unchanged. No root copy/glossary/sidecar writes.
- Find actual mobile Backup and Sign out canonical keys/source uses for real composite regression (author is also checking); do not guess. Record unresolved source inconsistency about skipped-large count separately as root/author followup, not code scope.
- Run affected translator tests and syntax/diff checks. Commit ONLY two owned files and write task-7-report.md with exact contract/commands/output. Independent task review/fix loop before applying actual mobile annotation.

### Task 11: complete archive catalog arguments

Technical decision and guard specification: `.superpowers/sdd/2026-11-01-help-portuguese/task11/brief.md`. Existing authorized implementation continues natively.

- [x] Add real isolated CLI positive tests for count X/Y and literal noun zip, plus invalid input/provenance/atomic/budget cases.
- [x] Run focused tests and capture genuine unsupported-part RED.
- [x] Add narrow simple-arguments full-message rendering in translate-help.mjs.
- [x] Run focused GREEN, complete Help tests, syntax/diff checks.
- [x] Fresh independent review, fix/rereview, local code-only commit, then unblock actual archive translation annotations.

### Task12: same-caller catalog-valued argument

See task12/brief.md for the precise interface and guard requirements.
- [x] Add actual disk-image heading positive and invalid reference/provenance/literal/atomic tests; observe unsupported-object RED.
- [x] Resolve only same-caller full plain catalog arguments; preserve existing simple/numeric modes.
- [x] FocusedGREEN, fullHelp suite, syntax/diffchecks.
- [x] Freshindependent review/fixloop, code-onlylocalcommit; unblock heldflow and both translation reviews.

### Task13: documentary trailing ellipsis

Exactcontract/reviewfocus in task13/brief.md.
- [x] Real mobile-label Unicode/ASCII positive +invalid provenance/base/literal/budget atomic tests; genuine RED.
- [x] Minimal whole-label documentary-ellipsis annotation.
- [x] FocusedGREEN/fullHelp/syntax/diffchecks, freshindependentreview/fixes.
- [x] Code-onlylocalcommit then releaseheldmobileguides through normalreviews.

### Task 18: parameterized rendered control lead

See the plan workspace task18-brief.md for the exact discovered caller, constraints and tests.
- [x] Reproduce actual View only lead CLI rejection, implement narrow verified parameterized caller support.
- [x] Targeted RED/GREEN and atomic negative tests, syntax/diff, fresh independent review.
- [x] Final full Help checks and code-only local commit, then release held guides for genuine language review.

### Task19: production build test accepts the Portuguese HTML language tag

Exact one-file test-only contract in task19-brief.md.
- [x] Actual existing assertion RED against real isolated published PT HTML, then mapped lang GREEN.
- [x] Existing build test file and fresh Help typecheck, independent review, code-only local commit.
