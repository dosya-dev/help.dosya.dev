---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "en",
  "revision": 6,
  "title": "Recover from a text edit conflict",
  "summary": "Protect browser text edits when another version may have landed: preserve the draft, reopen the newest content, merge deliberately, and save once.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Reviewed against apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, and apps/api/src/pages/api/upload/init.ts on 2026-10-14. Production behavior was not queried; this revision is awaiting publication. Narrow source check on 2026-10-23 against apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts, and the upload initialization path: distinguish the full-page plain-text/Markdown editor from the viewer overlay, including current-content loading, save controls, drafts, and client-side conflict checks. Original full-article review date retained; production was not queried.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "text editor version conflict",
    "Browser text editing",
    "Dosya help",
    "cloud storage"
  ]
}
---
The full-page editor for `.txt`, `.md`, and `.markdown` checks current file details before saving and can warn **This file changed since you opened it.** The viewer overlay for other readable text has no such pre-save check. Neither editor sends `expected_version` to make the final write atomic, so the full-page check cannot rule out a change made between that check and the upload.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Theme-aware four-step map for copying an unsaved draft, closing without saving, reopening the latest version, and merging before Save version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The map shows manual draft-preservation and merging, required for the viewer overlay and still useful alongside the full-page editor’s pre-save conflict check. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Stop editing when you learn another client saved the same file. If the full-page editor reports a change, choose **Cancel** while you review it; do not choose **Overwrite** automatically.
2. Copy the full draft to a local editor or secure temporary file. The overlay keeps unsaved content only in memory. The full-page editor stores local drafts when browser storage is available, but this is neither a cloud save nor guaranteed recovery.
3. Inspect **Versions** and current content. The full-page editor offers **Save as copy** to keep your draft in a separate file in the same folder; it then opens that copy. Alternatively, preserve the draft locally before leaving. Full-page navigation with unsaved changes offers **Keep editing** or **Discard changes**; discarding also clears its local draft.
4. Reopen **Edit** against current content and merge only the intended changes. Full-page editing always fetches current bytes; for the overlay, choose **Latest** in the preview before reopening Edit.
5. Choose **Save** in the full-page editor or **Save version** in the overlay. Full-page **Overwrite** deliberately saves the draft as a new current version after a conflict warning; it does not merge the documents. Preserve the draft on failure, and check current content before retrying an uncertain response.
6. Reopen **Versions** and inspect the new **Latest** row, confirming it contains the accepted changes and your merged edits.

**Why coordination still matters.** The upload API supports `expected_version` and can reject stale clients with `409 version_conflict`, but neither browser editor sends it. The full-page editor’s separate pre-save check is helpful, not an atomic guarantee; the overlay has no equivalent warning. Coordinate edits and inspect the final result.

**Recovery after an accidental save.** While a prior version remains within retention and version limits, preview it and compare it with the new latest row. Merge forward or use Restore, which creates another new version rather than deleting history.

## Expected result

The final latest version contains the deliberately accepted changes, or the draft is preserved as a separate copy. You checked current content and did not treat a client-side conflict check as an atomic write guarantee.

## Related guides

- [Edit text with the current browser controls](/files/edit-text)
- [Use append-only file version history](/files/version-history)
