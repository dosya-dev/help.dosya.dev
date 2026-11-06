---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "en",
  "revision": 7,
  "title": "Resolve a name conflict during restore",
  "summary": "Resolve file restore name-conflict refusals, understand automatic folder-root numbering, and verify the destination without overwriting another record.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Reviewed against apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts, and apps/api/src/lib/files/purge.ts on 2026-10-14. Production behavior was not queried; this revision is awaiting publication. Narrow source check on 2026-10-23: Verified file precheck and unique-constraint fallback in apps/api/src/pages/api/files/[id]/index.ts, transactional subtree refusal and root naming in apps/api/src/pages/api/folders/[id]/index.ts, and restore name-clash tests; corrected the obsolete same-name coexistence claim. Original full-article review date retained; no production action. Narrow source check on 2026-10-23: Verified available-root naming in apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts and folder-trash.unit.test.ts: suffix probing starts at (2), not (1); corrected both examples. Original full-article review date retained; no production action.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "trash restore name conflict",
    "Deleted-item retention and cleanup",
    "Dosya help",
    "cloud storage"
  ]
}
---
Restore behavior differs by item type. A file restore refuses a live same-named file in its destination with `409 name_conflict`; it does not silently replace or rename either file. A folder root receives an available name such as `Photos (2)`, but a conflicting file inside its restored subtree can still refuse the whole restore.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Theme-aware four-step map for identifying a deleted file or folder, checking its destination, restoring it, and reading the resulting name." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The map distinguishes automatic folder renaming from the file restore path. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. In **Deleted**, determine whether the target is a file or a folder. Compare timestamps and details before acting on a repeated name.
2. Check the original destination when you know it. If a folder with the desired name already exists there, expect the restored folder to receive the next available numbered name.
3. Choose **Restore** on the single row. You need the applicable delete-own or delete-any permission because the restore endpoint reuses those role gates.
4. For a folder, read the toast’s returned name. Dosya uses that server-selected final name instead of the stale trash-row name.
5. If a file restore reports that the name already exists, leave the deleted file in trash and inspect the live destination record. Rename or move the conflicting live file only after verifying its identity, then retry Restore. A folder restore can likewise report a file-name conflict inside its subtree; that failed restore leaves the subtree in trash.
6. Rename or relocate one restored item only after confirming which record is which. File names allow up to 255 characters; folder names allow up to 100 and must remain one path segment.

**Related restore blockers.** A file whose containing folder is still trashed fails with `This file's folder is in the trash - restore the folder first`. A folder deleted as part of another folder must be restored through that parent trash root.

## Expected result

A folder root can return under an available name such as `Name (2)`. A live same-name file conflict is reported instead of creating duplicate names or overwriting bytes; resolve the correct live record before retrying, and verify the final restored destination.

## Related guides

- [Inspect Deleted items before restoring](/files/review-deleted-items)
- [Restore deleted files and folders](/files/restore-deleted)
