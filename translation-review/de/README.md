# German help translation work

Translate every English source article directly into German. English remains the default language. The goal is the complete 787-article corpus; all 787 articles now have independently AI-reviewed German drafts. No articles remain untranslated. No German article has native approval or publication approval.

Use `.claude/skills/dosya-translate/SKILL.md`, the English and German voice guides, the complete German glossary and do-not-translate list. The local skill and voice guides are intentionally ignored by the repository and must be installed before using the authoring commands.

Each article has a contextual `.batch.json` and assembly `.json`, translation `.out.json`, final target-only `.target.json`, monolingual reports and focused follow-up reports, a full English/German reviewer pair, meaning reports and exact input hashes. `.review-status.json` accepts only matching final text and current checker evidence. AI reviews do not establish native quality.

An identically spelled catalog label does not localize a different surface. Browser-extension controls and raw API notification group names/notes keep the exact English labels actually displayed. Per-article `.english-ui-labels.json` annotations preserve documented English controls at individual token occurrences. Actual German web consent/completion controls remain German. `.label-fixes.json` files retain the audit proposals, and `.label-fixes-applied.json` explains applied, adjusted and intentionally skipped proposals. Search phrases remain German where they are not actual product names.

From the repository root:

```sh
node apps/help/scripts/translate-help.mjs status --locale de
node apps/help/scripts/translate-help.mjs assemble --locale de --article ARTICLE
node apps/help/scripts/translate-help.mjs review-inputs --locale de --article ARTICLE
```

After any wording change, repeat target-only language review and independent meaning review before recording acceptance. Checker inputs include acknowledgment notes, glossary, literal projections, English control annotations and checker code. Reassemble after they change.

`checkpoint-2026-10-28-787.json` records all **787 independently AI-reviewed drafts (20,347 article strings)** and zero missing articles. Every article has exact final-text monolingual and bilingual evidence, unchanged raw reviewer-input hashes, a current checker pass against 416 terms and expanded text within its length limits. `full-corpus-source-audit-2026-10-28.json` and `full-corpus-review-audit-2026-10-28.json` cover the complete corpus. Earlier checkpoints remain saved.

The final checkpoint adds all 16 developer webhook guides (387 fields) and fully rereviews the existing webhook troubleshooting and support-privacy guides (70 fields) after terminology consistency changes. All 17 webhook guides total 423 fields. Reviews preserve permissions, event/delivery identity, exact code and headers, retry/counter/history behavior, raw-body signatures, key cutover, safe diagnostics and schema-versus-file-version distinctions. The independent meaning pass also corrected omissions in stale-work rejection and once-shown signing-key metadata.

Fresh final verification passes: 294 Help tests across 19 files, typecheck across 59 files with zero errors/warnings and 20 existing hints, exact source round-trips for all 787 articles, 285 Help interface strings plus one mobile catalog correction, and the 1,765-page production build. All 2,361 catalog rows match current metadata/body hashes; German coverage is 787 drafts, zero missing, zero stale and zero published. All 1,578 protected English/Turkish/source/API-catalog/release inputs remain byte-identical.

German is still excluded from production navigation, pages, canonical/hreflang links, sitemap, search and llms article discovery. English remains the default and Turkish remains present. No API/DB writes, deployment or push were performed. The pre-existing Turkish release gate still reports 786 missing native-review records; no approvals were changed.

Draft translation is complete. Publication requires native German approval and coordinated correction of the affected source contracts. There are 61 manual source prerequisites, including five new webhook artifacts for disabled-endpoint retries/pending history, response-body timeout classification, cached signing secrets during rotation, bulk first-attempt timing and retained health-cleanup errors. AI review does not establish native quality or resolve source/backend discrepancies.

The mobile `common.label.downloadLimit` field now reads `Download-Obergrenze` in both `packages/i18n/mobile/de.json` and its vendored runtime copy. CreateShareSheet and EditShareSheet use it for a total count; the previous `Downloads pro Stunde` label described an hourly rate incorrectly. `catalog-mobile-share-limit.*` records the separate one-string target-only and bilingual review, exact input hashes and canonical checker evidence. It is not counted among the 285 Help interface strings and has no native approval.

A source-accuracy issue remains in the English retry-failed guide: its exhausted native staging explanation differs from the current planner, which retires exhausted pending rows to visible error rows after the staging-room gate. `mobile-backup-retry-failed.source-discrepancies.json` records the exact evidence and required cross-locale correction before publication. This is a documented manual publication prerequisite, separate from translation-fidelity acceptance and the automated checker. The German draft currently preserves the English meaning; do not silently change just one language or treat AI review as native signoff.

The archive-save guide also has a source discrepancy: English says no separate download permission is required, but the current API COPY path calls `downloadGateFor` and refuses `view_only`. `mobile-archive-save-entry.source-discrepancies.json` records the evidence. Correct the English and affected translated locales together before publication. The German draft preserves the English source, so passing fidelity reviews do not resolve this manual prerequisite.

Two desktop source discrepancies are also open. `desktop-find-installed-version.source-discrepancies.json` records that the Finder-location row reports integration state (`On`/`Off`), while English says it identifies an app location. `desktop-one-off-upload.source-discrepancies.json` records that the current upload drop-zone label includes files or folders, while English names the older files-only label. Coordinate each English and affected-locale correction before publication. The German drafts preserve their source meaning; none of these four manual publication prerequisites is resolved by passing the automated translation checker.

`desktop-video-playback.source-discrepancies.json` records a fifth prerequisite: the English guide describes native Chromium controls, while the current desktop mounts the shared DosyaVideo/Video.js player. The host supplies a German failure message but no control labels, so its `Play` and `Download` remain English defaults. Per-occurrence source proof preserves those actual labels. Correct the native-player source framing and affected translations together before publication; translation-fidelity acceptance does not establish that the source instructions match the current product.

`desktop-sync-conflict-loop.source-discrepancies.json` records a sixth manual source prerequisite: its English step says Keep both uploads the renamed local variant unconditionally, while `resolveConflict` skips that upload for `pull`/`pull-safe` and requests a poll to refill the original. Correct English and affected translations together before publication. The German draft preserves the source meaning. The longer conflicts guide explicitly scopes its upload/refill instructions to Full Sync and does not make the same unrestricted claim.

`archive-entry-preview.source-discrepancies.json` records a seventh manual prerequisite: reselecting the same failed text row does not change the selected node or entry URL, so it cannot rerun the fetch effect. Correct the English retry advice and affected translations together before publication. German preserves the source pending that correction.

`audio-lyrics.source-discrepancies.json` records an eighth: the generic guide says metadata headers are discarded without qualifying timed mode. The current parser discards non-cues in timed results, but falls back to every nonempty raw line when no timed cue parses. The dedicated troubleshooting guides already describe that distinction. Qualify English and affected translations together before publication; AI fidelity acceptance does not resolve source accuracy.


`clear-file-filters.source-discrepancies.json` records a ninth manual prerequisite: its English troubleshooting says folder rows remain unfiltered during a name search, while current folderListingCore filters both folder and file names. The newer current-folder guide already describes the corrected behavior. Correct English and affected locales together before publication.

`remove-from-group.source-discrepancies.json` records a tenth: the Desktop recovery step names Add to group, but Desktop exports unused API helpers and has no corresponding renderer control. Clarify the recovery platform or implement the control, then update affected locales together. German preserves the source instruction and absent-catalog label pending correction.


`browse-folder-tree.source-discrepancies.json` records an eleventh manual prerequisite: the English example names Move here, absent from the current web catalog and picker. Current move confirmations use Move (`files.action.move`); archive save uses Save here (`common.action.saveHere`). Correct the source and affected locales together. German preserves the obsolete English label instead of borrowing a desktop translation.


`comments-edit-own-comment.source-discrepancies.json` records a twelfth manual prerequisite: retained edit text does not prove that the save failed. The API commits before its response, and a lost update response can keep the preview editor open after a committed mutation. The thread reload hook catches its own errors, so a refresh failure alone is not the claimed cause. Coordinate a refusal-versus-uncertainty correction in English and affected locales, and inspect stored text before resubmitting. Also review the unchanged-state wording in `comments-correct-own-comment` for that response-loss case.

`comments-correct-own-comment.source-discrepancies.json` records a thirteenth: the English correction step asks for a comment menu, while the preview uses inline controls and standalone Comments uses hover controls. The own-delete and accidental-delete guides use the same menu wording. Correct the English and affected locales together. German currently preserves the source instructions; AI fidelity acceptance does not resolve either prerequisite.


`folder-choose-lock-or-restriction.source-discrepancies.json` records a fourteenth manual prerequisite: body6 groups public share links with member actions restored after password entry, despite public share gates ignoring all personal unlock tokens. Later body18 correctly states the distinction. Clarify English and affected locales so public links require removal of the applicable full lock, while personal member access may use the one-hour grant. German preserves source fidelity until coordinated correction.


`wordpress-plugin-install.source-discrepancies.json` records a fifteenth manual prerequisite affecting installation, both connection guides and update: current plugin version/minimum, ZIP directory and activation failure behavior differ from the English source. The admin session-error quote also needs alignment. Correct English and affected locales together.

`wordpress-copy-detected-warning.source-discrepancies.json` records a sixteenth: a home-URL-only change does not trigger the current heartbeat clone branch. Detection compares normalized `site_url` only when the stored fingerprint matches. After clearing a copied local credential the plugin also offers `Connect to dosya`, rather than the step’s `Connect again`. Qualify English and affected locales together. German preserves current source fidelity; AI acceptance does not resolve product-source accuracy.


`wordpress-backup-failed.source-discrepancies.json` records a seventeenth prerequisite: upload-only failures do not use the same Retry now/scope-preservation path as failures before local completion. Correct the English recovery instructions and affected locales together.

`wordpress-full-vs-incremental.source-discrepancies.json` records an eighteenth: wp-admin Size shows own/new-volume bytes rather than the total restore set. Referenced volume bytes appear separately in `bytes_total`, used by the dosya web overview. Correct English and affected locales together. German currently preserves source fidelity; AI acceptance does not resolve product-source accuracy.


`trash-file.source-discrepancies.json` records a nineteenth prerequisite: file deletion wording needs to distinguish own-upload and other-upload permission branches rather than implying delete-any is a superset. Correct English and affected locales together. A fresh current-source and HEAD check ruled out the earlier missing-toast-key hypothesis: the current call uses the correct common filename message. German remains unpublished.


`duplicates-delete-selected.source-discrepancies.json` records a twentieth prerequisite: the confirmation amount is the full byte sum of selected copies, not the selected groups’ `(copies - 1) * size` estimate. Correct English and affected locales together.

`duplicates-select-all-but-newest.source-discrepancies.json` records a twenty-first: page-level selection replaces the set, while group-level selection adds older rows without unchecking a previously selected newest row. Qualify keeper claims in the source and affected guides/locales before publication. German currently preserves source fidelity.


`carplay-browse-library.source-discrepancies.json` records a twenty-second prerequisite: the 100-row page limit applies to files, while direct folders are returned separately. Qualify the combined-item cap in English and affected locales. German preserves current source fidelity and remains unpublished.


`ai-app-connect.source-discrepancies.json` records a twenty-third manual prerequisite across connect and permissions guides: the source app-named approval button is only the verified-brand branch. Unverified clients receive generic **Allow** / **Zulassen**. Qualify English and affected locales before publication; the German drafts retain catalog-backed branded examples and remain unpublished.


`workspace-activity.source-discrepancies.json` records a twenty-fourth manual prerequisite: the older source names an unavailable authentication category and conditionally cites a Request identifier absent from browser event details. Coordinate English and affected locales with the current six-category catalog and rendered fields. German preserves source fidelity, keeps the cited absent Request name untranslated and remains unpublished.


`workspace-invite-correct-email.source-discrepancies.json` records a twenty-fifth manual prerequisite: the replacement-invitation source incorrectly implies that folder access can be selected in the invite dialog. The current dialog and create API accept recipient/role only, and the separate member-access workflow configures folder access after acceptance. Coordinate English and affected locales before publishing the faithful German draft.


`workspace-create-custom-role.source-discrepancies.json` records a twenty-sixth manual prerequisite affecting the creation and pre-invitation role-choice guides: they hard-code36 permission controls, while the current editor renders37. Coordinate English and affected locales, preferably instructing review of all current controls without a stale fixed count. German preserves the source count in unpublished drafts.


`workspace-member-removal.source-discrepancies.json` records a twenty-seventh manual prerequisite: the deletion guard counts owned, non-deleting workspaces, rather than all workspaces the account can access. Shared memberships do not satisfy the requirement to retain one owned workspace. Qualify English and affected locales together before publication. German preserves the supplied source in unpublished drafts.


`upload-files.review-artifact-repair.json` records a follow-up naming repair: the new glossary-focused report is kept as r4 after earlier r2/r3 reports. The superseding full r2, focused r3 and fresh r4 prove exact final monolingual coverage; the overwritten older r1 is not claimed as evidence.


`request-change-destination.source-discrepancies.json` records a twenty-eighth prerequisite: multipart initialization fixes the session destination, so a completion after a request edit can still write to the prior folder. Qualify English and affected locales to distinguish newly started uploads from already-initialized sessions. German preserves source fidelity in unpublished drafts.

`request-limits.source-discrepancies.json` records a twenty-ninth prerequisite: active multipart reservations also consume the request file count, while the older guide counts completed files only. The limits, destination-folder and recipient-removal guides also need to distinguish server-resolved recipient-token attribution from proof of inbox control. Coordinate English and affected locales before publication.


`request-resend-invite.source-discrepancies.json` records a thirtieth prerequisite: current web bulk feedback counts successful API responses out of pending recipients, rather than attempts, and uses different current toast labels. The related recipients/recovery guides also need that coordinated correction and current reminder-refusal advice. API success still does not prove provider acceptance or inbox delivery.

`request-failed-submission.source-discrepancies.json` records a thirty-first prerequisite: transport failure or a lost response does not prove a file was absent after a server commit, and request editing is available to authorized managers rather than only the workspace owner. Coordinate English and affected locales. The earlier recipient-identity prerequisite also now covers request-review-uploads. German drafts remain faithful and unpublished.


`troubleshoot-file-request.source-discrepancies.json` records a thirty-second prerequisite: the older source/captures retain manual staging, a final Upload N files control and post-cancel staged rows, while the page now starts automatically and removes canceled/waiting rows. Its only-connection-failure retry wording also excludes recoverable transient service errors. Coordinate English, affected locales and captures before publication. German preserves source fidelity in unpublished drafts.


`unavailable-link.source-discrepancies.json` records a thirty-third source prerequisite: revoked link details show Ended for the lifetime row, while the guide asks readers to read Expires. Qualify the source and affected locales by state before publication. The German draft preserves the supplied source; passing AI fidelity checks does not resolve the source/UI mismatch.


`webhook-troubleshoot.source-discrepancies.json` records a thirty-seventh manual prerequisite: English instructs opening delivery-row details for identifiers and attempt time, but the current table renders static rows and does not surface those fields. Correct English and affected locales together before publication. German preserves the supplied source in an unpublished draft.


`remote-download-direct-url.source-discrepancies.json` records a 38th manual prerequisite: English states that the stored name is limited to 200 characters, but registration adds a collision suffix after the probe sanitizer. The actual helper produces a 204-character result from a 200-character name. Qualify the probe-time limit and possible collision suffix in English and affected locales together before publication; the German draft currently preserves source meaning.


The remote-download cluster adds three source prerequisites. `remote-download-cancel.source-discrepancies.json` and `remote-download-source-changed.source-discrepancies.json` document unconditional cleanup wording despite best-effort abort/delete calls. `remote-download.source-discrepancies.json` documents that Home maps to an assigned anchor for confined members, affecting both generic and start guides. Correct English and affected locales together before publication. The German drafts preserve current source meaning.


`cloud-import-cancel.source-discrepancies.json` adds the forty-second manual source prerequisite: unfinished multipart aborts are attempted, but failures are caught and logged before cancellation completes. Qualify the unconditional cleanup wording in English and affected locales together before publication. Completed-file retention remains separate. German preserves the current English source meaning in an unpublished draft.


`rclone-create-dedicated-remote.source-discrepancies.json` adds the forty-third manual prerequisite: the official rclone obscure reference describes reversible password encryption/encoding, while the English guide categorically says it is not encryption. Distinguish this from secure secret storage and whole-config encryption in English and affected locales together before publication. German preserves the supplied source meaning in an unpublished draft.
