---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "en",
  "revision": 6,
  "title": "Check file-request limits before uploading",
  "summary": "Check accepted extensions, per-file size, and remaining slots before transfer, then recognize quota or concurrent-uploader refusals correctly.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Locally reviewed against current source behavior on 2026-10-14; production deployment was not verified. Sources: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Narrow automatic-upload correction source-checked on 2026-10-22 against src/pages/upload-request/[token].astro (addFiles, start, render, cancellation and receipt paths), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts and focused public-request tests. Accepted additions start automatically, active rows show percentage/bytes, cancellation removes active rows and Cancel all drops waiting rows. Historical staging/ready captures and workflow maps were visually inspected; obsolete references were removed, and retained images describe only the matching inspected state. The full-article lastReviewed date is unchanged. No production request or upload was made.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "request uploader check limits",
    "File-request uploader workflow",
    "Dosya help",
    "file sharing"
  ]
}
---
The request page lists only the limits configured by its owner. Check **Accepts**, **Per file**, and **Slots** before choosing files; workspace storage can still refuse a compliant selection.

## Steps

1. Open the complete request URL. If the page says **This request has expired**, **This request was closed**, or **No request at this link**, ask the sender for a current link before selecting anything.
2. Read the terms block. **Accepts** lists allowed filename extensions, **Per file** is the maximum for each individual file, and **Slots** shows remaining count against the request maximum.
3. Compare extensions case-insensitively, including the leading dot. A file without an extension is rejected when type restrictions exist, and a zero-byte file is always rejected.
4. Compare each file’s actual size with **Per file**; do not total several smaller files against that value. Files over 50 MiB use resumable multipart transfer with 10 MiB parts, but still obey the same per-file ceiling.
5. Keep the selection within the displayed remaining slots. Adding accepted items counts them immediately against the local provisional allowance and starts uploading automatically. A concurrent uploader can still take the final server slot before your transfer reserves it.
6. Add only files you intend to send, then watch each ledger line. There is no separate Upload button. Rejected rows explain why they cannot be sent. Server storage quota, a newly locked destination or **This request has reached its file limit.** can still stop an otherwise valid file.

## Expected result

Only files matching the displayed extension, size, and slot rules enter the upload queue; later server refusals remain visible on their own failed rows.

**The page cannot expose the owner’s remaining workspace storage, so there is no uploader-side quota number to precheck.**
**A request can close between your local check and the server receiving a transfer; the server rechecks every gate.**

## Related guides

- [Upload to a request](/sharing/request-upload)
- [Troubleshoot a request](/sharing/troubleshoot-file-request)
