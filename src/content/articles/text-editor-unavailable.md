---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "en",
  "revision": 6,
  "title": "Troubleshoot a text file that will not open for editing",
  "summary": "Diagnose a missing Edit control or Editor unavailable toast using the 2 MiB limit, type detection, lock state, raw access, and upload rules.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Reviewed against apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, and apps/api/src/pages/api/upload/init.ts on 2026-10-14. Production behavior was not queried; this revision is awaiting publication. Narrow source check on 2026-10-23 against apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts, and the upload initialization path: distinguish the full-page plain-text/Markdown editor from the viewer overlay, including current-content loading, save controls, drafts, and client-side conflict checks. Original full-article review date retained; production was not queried.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "text editor unavailable",
    "Browser text editing",
    "Dosya help",
    "cloud storage"
  ]
}
---
A missing **Edit** button usually reflects text eligibility, size, or the file’s lock mode. A loading failure appears differently in the two editor paths: plain text and Markdown use a full-page error screen, while other readable text uses the viewer overlay’s **Editor unavailable** toast.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Theme-aware four-step map for checking text eligibility, the 2 MiB threshold, file lock state, and the Editor unavailable loading error." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The diagnostic map separates pre-open eligibility from failures after Edit is selected. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Confirm the file size in **Details**. Text preview and Edit use an exact ceiling of 2 × 1024 × 1024 bytes; a larger file must be downloaded and edited locally.
2. Check the filename extension or MIME type. Unsupported binary formats do not receive the text editor even if their name contains readable characters.
3. Check the file’s own lock mode. A `full_lock` file has no text **Edit** control even after a valid password unlock.
4. If **Edit** is present, select it once. For `.txt`, `.md`, and `.markdown` from Files, a failed load stays on the full-page error screen with **Try again**. The overlay used by other readable text closes and reports **Editor unavailable — Could not open the text editor.** if its raw fetch or editor initialization fails.
5. Refresh the viewer and retry after restoring connectivity. If normal preview also fails, test **Download**; access, hidden-item, ancestor-lock, or file-not-found gates may be blocking the raw bytes.
6. If opening succeeds but saving fails, treat that separately. The full-page **Could not save this file** or overlay **Save failed** message can reflect `upload_files`, storage, extension policy, concurrency, destination, or locked-backup rules.

**Full-lock rule.** Unlocking grants byte access without changing the stored `full_lock` mode, and the editor always excludes that mode. If authorized, remove or change the full lock before reopening the viewer; otherwise download the file and edit it locally.

**What the UI does not diagnose.** The overlay’s Editor unavailable toast collapses fetch and initialization failures into one message; the full-page editor displays its load error and a retry control. Neither proves the file is corrupt. There is no editor cache-reset button.

## Expected result

You either open the file in CodeMirror or identify the exact eligibility gate: unsupported text classification, more than 2 MiB, an unchanged full file lock, byte-access failure, or a transient editor-load problem.

## Related guides

- [Edit readable text files](/files/edit-text)
- [Use version history after a save problem](/files/version-history)
