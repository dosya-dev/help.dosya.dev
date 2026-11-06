---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "en",
  "revision": 6,
  "title": "Save changes to a text file",
  "summary": "Save browser text edits as a new version, distinguish full-page Save from overlay Save version, and verify current content after success or an uncertain response.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Reviewed against apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, and apps/api/src/pages/api/upload/init.ts on 2026-10-14. Production behavior was not queried; this revision is awaiting publication. Narrow source check on 2026-10-23 against apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts, and the upload initialization path: distinguish the full-page plain-text/Markdown editor from the viewer overlay, including current-content loading, save controls, drafts, and client-side conflict checks. Original full-article review date retained; production was not queried.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "text editor save changes",
    "Browser text editing",
    "Dosya help",
    "cloud storage"
  ]
}
---
The text editors upload the complete edited document as a new version of the same file. Plain text and Markdown from Files use the full-page editor’s **Save** control and stay open after success. Other recognized readable text uses the viewer overlay’s **Save version** control, which closes the overlay after success.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Theme-aware four-step map for reviewing a text edit, choosing Save version, waiting through Saving, and reopening the newest version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The map shows the viewer overlay’s Save version workflow. The full-page plain-text/Markdown editor uses Save and stays open after saving. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

**Required access.** You need workspace membership, Files access, `upload_files`, a writable destination, and enough plan/workspace storage. Upload extension policy, per-file size, member allowance, concurrency, hidden scope, and locked-backup rules still apply to this save.

## Steps

1. Open a supported file with **Edit** and make the smallest intended change. The editor wraps long lines but does not imply they were reformatted.
2. Re-read the surrounding lines. Dosya sends the whole editor document, not a patch, so unintended deletions elsewhere would be included.
3. Choose **Save** in the full-page editor or **Save version** in the overlay. The button is disabled and reads **Saving…** during the request. The full-page editor may first report that the file changed; cancel and merge, save a separate copy, or deliberately overwrite only after reviewing the conflict.
4. Keep the tab open until the operation finishes. Full-page local drafts are a recovery aid when browser storage is available, not a completed cloud save. The overlay keeps unsaved text only in memory.
5. Full-page success reports **Saved as a new version** and leaves the editor open with updated saved status. Overlay success reports **Saved — File saved as new version.**, closes the overlay, and refreshes the viewer.
6. Check the changed text and newest Versions row. The full-page editor can open **Version history**; the overlay returns to the viewer. If saving fails, preserve a local copy before retrying, and verify current content after an uncertain network response.

**Failure wording.** The full-page editor reports **Could not save this file** with error details; the overlay reports **Save failed**. Initialization or byte transfer can include a server message, `Could not start upload`, or `Failed to save`. Preserve the draft and resolve the cause. If the server committed a save but its response was lost, a reported failure does not prove that no new version exists.

## Expected result

A confirmed save keeps the original file ID and name and makes the edited text current. Earlier versions remain subject to retention and version limits. The full-page conflict action **Save as copy** instead creates a separately named file. A reported failure requires checking current content before assuming no write occurred.

## Related guides

- [Learn which text files can be edited](/files/edit-text)
- [Open and inspect version history](/files/version-history)
