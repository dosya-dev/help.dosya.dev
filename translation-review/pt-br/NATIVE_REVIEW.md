# Brazilian Portuguese native review handoff

All 787 Help articles (20,346 original fields), all 285 Help interface strings and six additional accessibility labels are drafted directly from English in Brazilian Portuguese. English remains the default. Portuguese uses `/pt-br`, HTML/hreflang `pt-BR` and Open Graph `pt_BR`.

The independent AI fluency and whole-article meaning reviews accept the current text. Every canonical checker is clear, and the original English/published-language sources and app catalogs remain unchanged. These are reviewed drafts, not native approval or a publication instruction. Native human approval is **pending for the entire corpus**.

## Review inputs

- [Complete article and evidence index](native-corpus-index.json): source/target paths, preview paths, current file hashes, field counts and authentic review artifacts for every article.
- [First article reviewer packet](create-account.native-reviewer-packet.md).
- [Help interface reviewer packet](interface-navigation.native-reviewer-packet.md).
- [Packet index](native-packet-index.json).
- [Source-owner issues](source-issues.json): canonical English and current behavior sometimes disagree. The translation preserves the English claim; it does not silently repair product facts.
- [Accessibility evidence](protected-accessibility-copy.review-evidence.json): six separately reviewed HTML labels, including the standalone file-request table label.
- [Final verification](final-verification.json): build, test, preservation and preview evidence, with unchanged baseline failures distinguished from this change.

## What the native reviewer checks

Use the running Portuguese preview and the actual Brazilian Portuguese app screens. Check natural phrasing, você/third-person instructions, fixed scoped terms, complete real control labels, figures and their alternative text, conditions, permissions, quantities and consequences. The source screenshots still show the English interface; their alternative text is Portuguese. Some actual public controls have no translated catalog entry and deliberately retain their real English labels. Existing awkward app-catalog labels are flagged for their owner rather than changed in Help alone.

Return corrections by article and field (or interface source key). Any text change needs fresh independent review and a current canonical checker. The current handoff snapshot is identified in `native-corpus-index.json`; it is a review manifest, not the release approval corpus hash.

## Publication remains separate

No Portuguese page was published, deployed, pushed or merged. Production excludes the drafts from HTML pages, language navigation, search, sitemap and discovery. Draft previews omit interaction widgets and make no production Help API requests.

After native review and source-owner reconciliation, release work must bind approval to the actual final corpus, prepare the released Portuguese revision registry and localized social images, and pass the normal release checks. Existing release-gate failures are unchanged from the starting baseline; no approval file was edited to bypass them.
