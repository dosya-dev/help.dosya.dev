---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "en",
  "revision": 6,
  "title": "Add several files to a request",
  "summary": "Check files before adding them by picker, folder, drop, paste, photo library or camera, then monitor the automatic three-file upload queue.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Locally reviewed against current source behavior on 2026-10-14; production deployment was not verified. Sources: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Narrow automatic-upload correction source-checked on 2026-10-22 against src/pages/upload-request/[token].astro (addFiles, start, render, cancellation and receipt paths), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts and focused public-request tests. Accepted additions start automatically, active rows show percentage/bytes, cancellation removes active rows and Cancel all drops waiting rows. Historical staging/ready captures and workflow maps were visually inspected; obsolete references were removed, and retained images describe only the matching inspected state. The full-article lastReviewed date is unchanged. No production request or upload was made.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "request uploader stage files",
    "File-request uploader workflow",
    "Dosya help",
    "file sharing"
  ]
}
---
Accepted files start uploading as soon as you add them. There is no separate Upload button or guaranteed review pause. Check the source files, request destination and rules before confirming a picker selection, dropping a folder or pasting files.

## Steps

1. Open the active request and read its destination, sender, message, and terms. Enter **Your name (optional)** and **Your email (optional)** only if you want them used for the uploader folder label.
2. Check the intended source files and folder tree on your device before adding them. On desktop, choose **Browse files** or **Choose a folder**, click the drop area, drag a tree onto the page, or paste copied files. Touch devices show **Photo library**, **Take a photo**, and **Browse files** instead of drag and drop. Each of these additions can start sending accepted files immediately.
3. Watch the ledger after each addition. Active rows show percentage and transferred bytes. Folder picks and drops retain relative directories. A selection is skipped when name, size, modified time and path match a row already in the local queue; this is a duplicate-selection check, not a content-byte comparison.
4. Remove an unintended waiting or rejected row with its × control. An active row offers **Cancel _filename_** and is removed after cancellation. Because sending starts automatically, canceling cannot guarantee that no bytes reached Dosya or that server completion was reversed.
5. Read every row marked **cannot be sent**. Correct the named source-file problem before adding a replacement, which also starts automatically. Accepted queued rows count against provisional slots, while rejected and failed rows do not reduce the local remaining-slot calculation.
6. Keep the page open while the automatic queue runs. Dosya sends at most three files concurrently. Files over 50 MiB split into 10 MiB parts with up to three parts in flight for that file. Wait for successful checkmarks and the receipt before treating the files as delivered.

## Expected result

Accepted rows enter the transfer queue automatically and retain folder structure. Preflight-rejected rows send no content. Removing a waiting row prevents that local row from starting, but canceling an active row does not prove that no server copy exists. Check received rows and the receipt before resending or withdrawing a submission.

**Cancel all** cancels active browser requests and removes waiting rows. Add a canceled file again only after checking that the server did not already receive it. Multipart abort and slot release are best-effort; see the upload guide for ambiguous completion and cancellation outcomes.
**When uploader folders are enabled, Dosya chooses the folder from name, invited recipient email resolved from the bearer `?r=` token, typed email, dropped root folder, then guest code.**

## Related guides

- [Upload to a request](/sharing/request-upload)
- [Troubleshoot a request](/sharing/troubleshoot-file-request)
