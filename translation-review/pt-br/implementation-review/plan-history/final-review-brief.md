# Final whole-branch code and spec review

Read-only review at /Users/firatkaya/Desktop/Projects/dosya.dev/.worktrees/help-portuguese. Base5b7a6a632 → HEAD 2cd982cd00ce113af55448fffb51896fde5cb6b1. Do not edit source/index/HEAD or dispatch agents. You may write your report at final-review-report.md in this plan workspace only.

## Scope and authority

Read docs/superpowers/specs/2026-11-01-help-portuguese-design.md and the plan. All787 EN→pt-BR Help drafts/20,346originalfields +285HelpUIstrings +6extraaccessibilityattributes are complete. NativeHuman0; draft-only, Englishdefault, no production writes/deploy/push/merge. Portuguese route/internal/API pt-br; HTML/hreflang/catalog/checker pt-BR; OGpt_BR. ExistingEnglish/publishedTR/DE/FR/ES/appcatalogs immutable, original207glossaryobjects unchanged with414newscopedterms. AllAIpasses genuine/sourceblind+differentwholebilingual identity/currentexacttext, no fabricated nativeapproval.

## Review package and data navigation

final-full-branch.diff is the complete script-generated branch package (~142MB because17,700review artifacts); do not emit/read it all into one tool result. final-source-code.diff contains the COMPLETE26changedcode/config/migration/testfiles(~250KB) withcontext; final-language-data.diff contains the285UIdictionary andappend-onlyglossarydiff(~140KB). final-change-index.json lists ALLchangedpaths. These are views of the full diff, not omitted code.

The current committed data/evidence is under apps/help/translation-review/pt-br. Start final-verification.json, official-final-status.json, native-corpus-index.json, source-preservation-audit.json, sourceblind-snapshot-audit.json, interface-review-status.json, final-canonical-record-audit.json and NATIVE_REVIEW.md. Independently sample/validate actual files/hashes rather than trusting success labels. All787currentcanonicalrecords succeeded, checker0warnings/errors/stale0/native0. Target-only initial snapshots preserved787/20346fields; originalmaps valid and finalfocusmerges match current text; wholepairedrawSHA coverage complete. Sourceownerflags remain source issues, not permission to alterEnglish.

## Current verification

FullHelp355/35522files586.24s0, then finalassertion-only Task19 existingbuildfile158/158 andfreshHelp typecheck63files0errors0warnings21hints. Freshproductionbuild from CLEANb68bdf663 passed4411pages/9091files407s, before/after sourcefingerprintunchanged; portableprovenance stable-production-build-provenance.json. LatestHEAD onlyaddsverificationevidence afterthatbuild. Postbuild184/1846files18.45s0. API27locale/populatedmigrationtests+typecheck0. AdminHelp3/3; fulladmin1750pass3fail, missingchart-imagefailure reproducedbaseline,2clock-boundaryfailures26/26rerunpassbothcurrent/baseline; typecheck5exactbaselineerrors. Existingreleasegate10230diagnosticsbyte-equalbaseline after npmwrapperremoval; approvalfilesunchanged.

Published isolatedPTfixture23SEOchecks passedactualHTML; currentfull787draftbrowser19checks passed exact5word-fixsync/allcurrentMDhashesmatch, search787/picker/TOC/relatedlinks/API0. Sourceworktree devattempts had localVite60secModuleRunner timeout; exactisolatedfullsourcepreview outsidegitwatchscope works at4334. This observed fallback is disclosed, not claimed fixed. Rootexistingproductiondist contains0PT HTML/searchentries/sitemap/history/picker. SevennewGitblankEOFwarnings retained exactreviewed layout (6source-derived,1reviewedparagraph); allotherwhitespacechecks0, auditdocumented.

## Specific review focus

- Locale/path/tag separation, draft exclusions everywhere, defaultpublishedbehavior, source andreviewfreshness, fullsource/code/figurealt/token/metadata/UTF16 fidelity.
- SQL populatedlocale migration child rows/indexes/triggers and realD1/SQLite deployment constraints, API/admin locale isolation.
- New contextual catalog annotation modes and actualcaller proof, complete-message parsing withoutbranchslicing, atomic rejection, checkerhashes/literaloptins andfreshness.
- Check declaredruntime compatibility of the new actual .ts ICUparser import against .nvmrc/README Node22 expectations; do not assume environment guarantees absent fromrepo.
- Two deferred Task1 minors in progress.md lines66–67 MUSTtriage: firstmono key-completeness canacceptemptyinitialentriesiflaterfocusfills (actualcorpusinitialmapsALLvalid, buttoolbehaviorquestion remains); unusedbodybinding inPortuguese CLItest. Fiximportancebyactualeffects, not cosmeticpreference.

Use requesting-code-review template: clearcritical/important/minorfindingswithfile/line/trigger/effect/evidence, focusedmeaningfulverification ifneeded; do not mutatecheckout orsource. Explicitly list every behavior considered but declinedtojudge andwhy. Nativequality/signoff isoutside thisdraft-onlycode/spec review; no inventednativeapproval. Report conciseverdict forlocaldraft handoff, not productionpublication. No newfeatures/stylisticrefactors.
