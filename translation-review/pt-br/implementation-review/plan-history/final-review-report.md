# Final whole-branch review

Reviewed range: `5b7a6a632` → `2cd982cd00ce113af55448fffb51896fde5cb6b1` in the `help-portuguese` worktree. Verdict applies to the **local Brazilian Portuguese draft handoff**, not publication or production deployment.

## Strengths

- Locale identities are separated consistently: route/API `pt-br`, language/hreflang/JSON-LD `pt-BR`, and Open Graph `pt_BR`. Existing published-language catalog objects remain exact, and English remains the default.
- Draft exclusion is implemented at the relevant content, route, navigation, search, discovery, history/SQL registry, and interaction boundaries. The production artifact contains no Portuguese HTML, search entries, sitemap entries, or root picker entry. Draft article interaction widgets are omitted.
- The translation tooling validates actual catalog provenance, narrow annotation shapes, complete rendered-lead ICU messages, expanded UTF-16 limits, immutable tokens, raw assembly/output/checker inputs, whole bilingual coverage, and distinct reviewer identities. The new annotation tests exercise real catalog/caller inputs and atomic rejection, including malformed nested ICU and caller drift.
- The populated migration preserves existing locale rows, children, indexes, and triggers. The implementation uses deferred constraints rather than disabling foreign keys or renaming the old parent.
- Corpus and evidence preservation are strong. Independent checks below confirm the current 787 articles, 20,346 original fields, 285 UI strings, and six supplementary accessibility attributes. Native human approval is consistently pending.

## Issues

### Critical

None found.

### Important

1. **The rendered-lead path requires undeclared native TypeScript loading.**
   - Location: `apps/help/scripts/translate-help.mjs:491` (URL declared at line 14); declared environment: `apps/help/README.md:30`, `.nvmrc:1`.
   - Trigger: run the plain Node translation CLI for an article with a `rendered-lead` annotation on Node 22.12–22.17 without the experimental stripping flag. Help documents Node >=22, `.nvmrc` selects major 22, and the installed Astro package requires >=22.12. None of those establishes a >=22.18 floor or supplies a TS loader.
   - Effect: `await import(shareIcuParserUrl)` tries to load `apps/web/src/i18n/icu.ts` and throws `ERR_UNKNOWN_FILE_EXTENSION` before assembly can complete. Seventeen current annotations across five articles take this path, so correcting/reassembling those drafts is not portable across the declared runtime range. Passing tests on Node 22.20 do not cover this range.
   - Evidence: the actual command `node --no-experimental-strip-types apps/help/scripts/translate-help.mjs assemble --locale pt-br --article share-disable-downloads` exited 1 with `ERR_UNKNOWN_FILE_EXTENSION` on the checked-out parser. SHA-256 values of the assembly, target snapshot, review status, and Markdown remained unchanged. This reproduces the missing native-loader condition without installing another runtime. Node's [22.18 release note](https://nodejs.org/en/blog/release/v22.18.0) identifies 22.18 as the release enabling type stripping by default.
   - Fix: load the actual parser through a portable compilation/loading path supported by the declared runtime, retaining whole-message parsing and parser/caller freshness binding. Alternatively, explicitly raise and enforce the runtime floor. Add a regression that exercises a real rendered-lead assembly with native TS loading disabled; an import-only assertion would miss integration errors.

2. **A malformed initial fluency entry can be concealed by a later focused pass.**
   - Location: `apps/help/scripts/translate-help.mjs:641`–645; current regression at `apps/help/test/translate-help-portuguese.test.ts:235` covers absent keys but not invalid entries.
   - Trigger: the first `.mono.json` contains every key, but one entry is `{}`, `null`, `{text:"",changed:false}`, or lacks its boolean `changed`. A subsequent `.mono-rN.json` supplies the current final text for that key.
   - Effect: the first-pass gate counts keys only, then merges later maps and checks final text. It accepts a first pass that has no valid review entry for the affected field, allowing accidental partial or malformed whole-article review output to be recorded as complete independent fluency acceptance. A later focused pass does not establish that the original whole article was reviewed. This affects the workflow guarantee, although it does **not** invalidate the current corpus.
   - Evidence: evaluated the exact source block from `const monoFiles` through the final-text comparison in memory, using the real `account-data-export` batch, assembly, and final output. Each of the four invalid initial-title shapes above was accepted after a focused title entry supplied the correct final text. No review files were modified. Separately, all 20,346 actual initial entries passed nonempty-string, boolean-`changed`, changed-text/explanation, and snapshot checks.
   - Fix: validate every original entry before merging focused maps: non-null object, nonempty string `text`, boolean `changed`, and a nonempty explanation when `changed:true`. Preserve legitimate first-pass text that later corrections replace. Add real CLI negative cases for malformed original entries plus later valid focused replacements, alongside the existing missing-key case.

### Minor

No additional current findings.

Mandatory deferred-item triage:

- The earlier first-pass completeness minor is **Important finding 2** because its effect is false acceptance of incomplete review evidence, rather than cosmetic metadata inconsistency. The actual corpus remains verified.
- The earlier unused `body` binding is **resolved**. The extraction regression now destructures `{base,run,data}` at `apps/help/test/translate-help-portuguese.test.ts:224`; each binding is used. No cleanup is needed for the obsolete line-32 observation.

## Verification performed

All source/index/HEAD operations remained read-only. The only written review artifact is this report; the deliberate parser-failure reproduction left all inspected artifacts byte-identical. HEAD and tracked worktree status remained unchanged.

- Read the design, implementation plan, reviewer template, all 26 changed code/config/migration/test files in bounded diff passes, surrounding content/route/migration code, and the corpus/index/status/native handoff evidence. The path index exactly matches all **17,748** changed paths in the Git range. The 2,421-line code view is complete for the 26 code files; the large data package was inspected through actual files and full-corpus checks, not dumped wholesale.
- Independently checked **787 articles / 20,346 fields**: source metadata/body round trips, assembled target body and metadata, expanded UTF-16 caps, final merged fluency text, complete final bilingual source/target text, bilingual raw before/after hashes, identities, initial target-only snapshot shapes/raw hashes, and valid initial fluency entries. Checked **3,935 index file hashes**. Zero mismatches.
- Independently checked all **285 interface values** against reviewed bilingual output and source keys, exact placeholder sets, complete coverage, raw pair hashes, and distinct recorded identities. Checked all **six accessibility curations** against actual assembly tokens/current Markdown and their supplementary mono/bilingual values and pair hashes. Zero mismatches.
- Ran the actual `translate-help.mjs status --locale pt-br`: 787 sources/translations/batches/results; 787 independent AI reviews; zero failures, checker failures/warnings, stale checker/review evidence, or missing articles; zero native human approvals.
- Rehashed all **3,948 protected inputs**: unchanged. Compared the original glossary with Git base: its **207 objects and other metadata are exact**, with **414 appended, scoped objects**. Compared API/Help catalogs: the existing **3,935 objects are exact**, both catalogs match, and the additional **787 entries are drafts**. Portuguese history count and production source search count are zero.
- Rehashed all **9,091 built files** against the portable stable-build provenance: zero differences. Verified **4,411 HTML files**, zero Portuguese HTML/search/sitemap/root-picker entries, and no non-evidence code/data change from stable build commit `b68bdf663` to reviewed HEAD.
- Checked all **787 current Portuguese Markdown files** against the isolated full-preview copy: zero differences. Inspected actual preserved published-fixture HTML for `pt-BR`, `pt_BR`, Portuguese canonical URL, and Article JSON-LD. The stored browser report records 19 full-preview checks and zero production Help API calls; the published fixture report records 23 SEO checks.
- Executed the existing populated migration test body against in-memory SQLite with `foreign_keys=ON`, using assertion adapters rather than writing Vitest cache: **24 assertions passed**. This covers historical revisions and populated EN/TR/DE/FR/ES children, preserved structures, new PT metrics/archive triggers, invalid `pt-BR` rejection, and `foreign_key_check`. The defer/replace approach matches [D1's documented constraint behavior](https://developers.cloudflare.com/d1/sql-api/foreign-keys/).
- Inspected primary successful logs for **355 Help tests / 22 files**, **184 post-build tests / 6 files**, **27 API locale/migration tests**, stable clean production build **4,411 pages in 407 seconds**, and the later zero-error Help typecheck. Read the Task19 report for its 158 build assertions and fresh typecheck. Earlier files named `final` contain superseded build/typecheck attempts; those were not treated as the final successful evidence.
- Compared baseline/current release diagnostic bytes after removing only the npm wrapper: exact match, **10,230 existing outstanding checks**. Approval files are among the unchanged protected inputs. Reviewed the recorded admin baseline comparison and targeted successful Help log; no claim that the full admin suite is green.

## Recommendations

Fix the two tooling findings together, add targeted regressions, and conduct one scoped review of those changes and their current-corpus compatibility. The verified Portuguese text itself needs no rewrite in response to these findings. Keep native approval and publication separate.

## Declined to judge

- **Native Brazilian Portuguese fluency, regional idiom, and human signoff:** a first-language human review is explicitly pending; this code/spec review does not supply it. I checked evidence/text consistency rather than claiming a new linguistic pass over 787 articles or 414 terminology decisions.
- **Truth of pre-existing English product claims and source-owner issues:** protected source claims are intentionally retained, with owner issues documented; repairing product/source discrepancies is outside this translation branch.
- **Forensic authenticity of historical agent sessions beyond saved evidence:** target-only snapshot shapes, raw hashes, whole-pair coverage, and separate recorded identities are verified; this checkout cannot independently prove what an earlier reviewer saw outside those artifacts or whether its session inherited other context. No additional authenticity or native-approval claim is inferred.
- **A production D1 migration run:** deployment/database writes were not authorized. The review uses actual populated SQLite behavior plus the documented D1 transaction/constraint contract; it does not claim a remote migration was executed.
- **A new complete end-to-end browser run or all-suite rerun by this reviewer:** the supplied successful logs were inspected, artifact/current-preview equivalence was independently checked, and focused failure/migration checks were run. The original 19 browser interactions, all 23 SEO assertions, 355-test run, full admin suite, and API typecheck were not repeated here.
- **The worktree Vite ModuleRunner timeout and watch-scope behavior:** the evidence explicitly discloses it and verifies the exact-source isolated preview fallback; diagnosing that environment issue is outside this branch's translation implementation. I do not claim it is fixed.
- **Existing admin chart-image/clock-boundary failures and baseline typecheck diagnostics:** recorded comparisons identify unchanged baseline issues. This review did not independently rerun the full baseline admin environment or repair unrelated tests.
- **Public release readiness, native approval corpus binding, released PT revision registration, localized social image generation, and deployment:** intentionally separate release work; draft handoff approval cannot substitute for those steps or bypass the unchanged release gate.
- **Seven documented blank-EOF whitespace warnings:** retained reviewed source-derived/paragraph layout is not a functional or draft-evidence defect, so no stylistic rewrite is requested.

## Assessment

**Ready for local draft handoff: With fixes.**

The current translation corpus, protected inputs, draft exclusions, and build artifacts are consistent and independently verified. Resolve the two translation-tooling defects before closing the handoff; neither finding calls for inventing native approval or publishing Portuguese content.
