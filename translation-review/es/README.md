# Spanish Help review

All 787 English Help articles are translated directly into Spanish for Spain, together with all 285 Help interface strings. Spanish uses `/es` and the `es-ES` language tag; English remains the default. Article translations remain drafts. No native human approval or Spanish publication is recorded.

The translation process follows `.claude/skills/dosya-translate`: the English and Spanish voice guides, scoped terminology and protected tokens are loaded for each batch; a source-blind AI reviewer checks fluency, then a separate AI reviewer checks the complete English/Spanish article. Changed passages repeat both reviews. AI acceptance does not establish native quality.

## Evidence

- [Complete corpus and exact review evidence](complete-corpus-verification.json): all article fields, authentic final monolingual text, complete bilingual coverage, frozen input hashes and preserved English/Turkish inputs.
- [Current full-corpus review-recorder verification](full-corpus-record-verification.json): current assembly, checker evidence and saved drafts validated using the original independent reviewer identities.
- [All image alternatives](expanded-image-alternative-verification.json): every embedded alternative agrees with its separately reviewed field.
- [Rendered Spanish SEO and development preview](seo-render-verification.json): isolated published fixture and actual draft development request; actual Spanish articles stay unpublished.
- [Glossary decisions](full-glossary-semantic-decisions.json): every final glossary warning assessed for its actual sense, with genuine corrections reviewed again.
- [English source and UI notes](english-source-issues-index.json): individual discrepancies or limitations preserved separately from translation corrections.

Article-specific `.review-status.json`, `.mono*.json`, `.meaning.json`, `.meaning-coverage.json` and frozen reviewer pairs provide the underlying evidence. Prior correction rounds remain in `review-history/`.

## Native review

Start with [the first article packet](create-account.native-reviewer-packet.md). Interface packets cover [navigation](interface-navigation.native-reviewer-packet.md), [home and search](interface-home-search.native-reviewer-packet.md), [reading](interface-article-reading.native-reviewer-packet.md), [categories](interface-categories.native-reviewer-packet.md), [interactions](interface-interactions.native-reviewer-packet.md), [errors](interface-errors.native-reviewer-packet.md) and [discovery](interface-discovery.native-reviewer-packet.md). Each contains the final glossary and space for corrections.

## Local preview and checks

From this worktree's repository root, run `npm run dev:help` and open `http://localhost:4324/es`. Development includes draft routes and translated article/fragment links. Production excludes Spanish drafts from HTML, public navigation, search, sitemap and discovery.

Validation commands:

```sh
npm --prefix apps/help run build
npm --prefix apps/help test
npm --prefix apps/help run typecheck
node apps/help/scripts/translate-help.mjs selftest --locale es
node apps/help/scripts/translate-help.mjs status --locale es
npm --prefix apps/help run check:translations
```

API Help/populated-migration and admin Help tests are also part of the verification. Publication requires its own current review and native approval evidence.

Latest local verification: production build passed with 1,765 existing public pages; Help tests 307/307, API Help/populated migration 25/25, admin Help 3/3, and typecheck with zero errors/warnings. Spanish draft HTML/search exclusion and all protected inputs were verified after content generation.

The separate `check:translations` publishing gate fails on a pre-existing Turkish native-review corpus-hash mismatch (786 native-review checks). The original baseline policy/catalog has exactly the same failures and identical Turkish catalog data. See [baseline comparison](release-gate-baseline-verification.json). This is separate from Spanish draft completion and must be resolved before a release; existing approval records remain untouched.
