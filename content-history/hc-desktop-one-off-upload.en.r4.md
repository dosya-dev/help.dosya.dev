---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "en",
  "revision": 4,
  "title": "Uploading from desktop without creating a sync pair",
  "summary": "Choose a workspace folder on the desktop Upload page, drop or browse for files or folders, and verify completion without creating an ongoing local-folder relationship.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verified the current native macOS desktop Upload page against an isolated local API/D1/R2 environment on 2026-10-12. A 31-byte text sample uploaded to the selected workspace root and reached the Complete queue state. Destination selection, retry, pause, cancel, multipart threshold and workspace-switch cancellation were source reviewed; folder upload was source reviewed on 2026-11-10 against apps/desktop/src/renderer/pages/UploadPage.tsx and apps/desktop/src/renderer/lib/dropped-entries.ts. Windows/Linux and production were not exercised. The screenshots date from 2026-10-12 and predate the current drop-zone label and its Select files and Select folder buttons.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "desktop upload",
    "one-off upload",
    "drag and drop",
    "upload without sync",
    "desktop app",
    "choose folder"
  ]
}
---
Open **Upload** in the desktop sidebar when you want to send files or folders once without pairing a local folder. Choose the destination before adding them, then wait for every queue row to reach **Complete** and verify the cloud copy in Files.

## One-off upload compared with sync

A one-off upload sends the selected files or folders to the chosen workspace folder. Later edits to the local originals are not watched or uploaded automatically.

A sync pair creates an ongoing relationship between a local folder and a cloud folder. Its mode can carry later edits and, in some modes, deletions. Use one-off upload for an occasional handoff; use Sync when you deliberately want continuing behavior.

## Before you start

- Select the correct workspace in the sidebar.
- Decide which cloud folder should receive the file. The default is **Root (top level)**.
- Keep the app open and the computer awake for the transfer.
- Check workspace storage and your upload permission.
- Use a harmless small sample first if the destination or account is new.

## Steps: choose the destination

1. Select **Upload** in the sidebar, or use **Upload files** from Dashboard.
2. In **Upload options**, select **Folder**.
3. Choose **Root (top level)** or a listed folder, then select **Select folder**. You can also create a folder from the Upload page.
4. Check the destination name shown near the Upload heading before adding files.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Desktop Upload page with the drop zone and Root top level selected under Upload options." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choose the destination in <strong>Upload options</strong> first. This example uses <strong>Root (top level)</strong>; you can drag and drop or use the file and folder pickers. Current versions of the app show a <strong>Select files</strong> and a <strong>Select folder</strong> button in the drop zone. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Upload the files

1. Drag files or folders from your file manager onto **Drop files or folders here to upload**, or use **Select files** or **Select folder** to browse your computer.
2. Watch each item in the queue. Up to three items can transfer concurrently.
3. Use the queue's pause control to stop starting pending work temporarily. Cancel returns active items to the pending state and pauses the queue.
4. If an item shows an error, correct the cause and use its **Retry** control or **Retry all failed**.
5. Wait until the header says **Complete** and each intended row has a check mark.
6. Open **Files**, browse to the chosen destination and open or download your sample to verify it.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="Desktop Upload queue marked Complete with one-off-project-note.txt at 100 percent." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Complete</strong>, the check mark and 100% show that this queue item finished. Verify the selected destination in Files before clearing the row. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## What happens during transfer

Files larger than 50 MiB (50 × 1024 × 1024 bytes) use the desktop app's resumable multipart path; smaller files use a single upload request. The service still enforces its current upload and workspace limits.

When you add a folder, the app first recreates it and its subfolders under the chosen destination, reusing a folder that already has the same name, then queues each file into its matching folder. You can add up to 2,000 files at one time; the app tells you how many it left out.

The destination is captured when a file enters the queue. Changing the folder selector afterward does not retarget items already queued. Choose the new destination before adding the next files.

Switching to another workspace while a queue contains items cancels the queue rather than silently sending them to the old workspace. Select the new workspace and add the files again after checking its destination.

## Expected result

Every intended row reaches **Complete**, and the files appear in the chosen workspace folder, inside any folders you added. No sync pair is created, and later changes to the local originals do not update the uploaded cloud copies automatically.

## Limits and safety notes

- The page copies files and their folder structure once. It does not create an ongoing relationship or mirror later changes to a folder tree.
- Leaving the page aborts active requests. Wait for completion before navigating away.
- Pause affects this upload queue. It is separate from the desktop Sync pause controls.
- Removing a pending or failed row removes it from the current queue; it does not delete a cloud file that already completed.
- **Clear done** only clears completed rows from the screen.
- Uploads use the workspace's configured storage location; the Upload page chooses the folder, not a region.

## Troubleshooting

**The file went to the wrong folder.** Check the destination that was selected when the file entered the queue. Move the completed cloud file in Files, then choose the intended destination before adding another file.

**The queue paused.** Select Resume on the queue. If the app or computer was offline, reconnect first.

**An item failed.** Read its error, check the connection, storage and permission, then use Retry. For repeated failure, test a small harmless file in the workspace root.

**Some folders could not be created.** Files that had no folder to go in are skipped, and the app says how many. Check your permission and the folder names, then add the folder again.

**The queue cleared after switching workspace.** This is deliberate. It prevents pending files from uploading to a workspace that is no longer active. Add them again in the new workspace.

**Complete is shown but I cannot find the file.** Recheck the workspace and folder selected at enqueue time, refresh Files and search for the exact filename. Do not create a sync pair to compensate for an unknown destination.

## Frequently asked questions

### Does a one-off upload sync later edits?

No. Upload the changed file again to create a new cloud version or use a deliberately configured sync pair.

### Can I upload without opening the Sync page?

Yes. Use **Upload** in the sidebar or **Upload files** from Dashboard.

### Can I change the destination after files are queued?

The new selection applies to files added afterward. Each queued item keeps the workspace and folder captured when it was added.

## Related guides

- [Uploading files and folders](/uploading/files-and-folders)
- [Desktop sync setup](/desktop/sync-folder)
- [Pausing, resuming or stopping desktop sync](/desktop/pause-resume-sync)
- [Fixing a failed upload](/troubleshooting/failed-upload)
