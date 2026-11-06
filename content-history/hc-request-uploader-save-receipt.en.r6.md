---
{
  "articleId": "hc-request-uploader-save-receipt",
  "locale": "en",
  "revision": 6,
  "title": "Save a file-request submission receipt",
  "summary": "Save the on-page received stamp with file names, total bytes, local time, and request reference before changing browsers or losing visitor history.",
  "category": "sharing",
  "articleSlug": "request-uploader-save-receipt",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Locally reviewed against current source behavior on 2026-10-14; production deployment was not verified. Sources: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/visitor.ts. Narrow automatic-upload correction source-checked on 2026-10-22 against src/pages/upload-request/[token].astro (addFiles, start, render, cancellation and receipt paths), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts and focused public-request tests. Accepted additions start automatically, active rows show percentage/bytes, cancellation removes active rows and Cancel all drops waiting rows. Historical staging/ready captures and workflow maps were visually inspected; obsolete references were removed, and retained images describe only the matching inspected state. The full-article lastReviewed date is unchanged. No production request or upload was made.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "request uploader save receipt",
    "File-request uploader workflow",
    "Dosya help",
    "file sharing"
  ]
}
---
Dosya shows an on-page receipt after at least one file succeeds; it does not download a receipt file. Save that visible record before leaving if you need independent proof.

## Steps

1. Keep the request tab open while any row shows active percentage and transferred-byte progress. Accepted additions start automatically; there is no final Upload button. Wait until every intended file has a successful checkmark and received record, then inspect the stamp. Leaving during transfer can lose anything that has not landed, and the browser may warn before unloading.
2. Confirm every intended file appears under **Earlier today** or another dated divider with **Received**. Failed, paused, or rejected rows are not proof of delivery.
3. Read the receipt stamp beneath the ledger. It names who has the files, totals the successful count and bytes, shows the local received date and time, and includes the first 12 characters of the request token as **reference**.
4. Compare the receipt count and bytes with the received rows. A mixed run can announce both received and failed counts; save evidence only after handling every failed line.
5. Use a screenshot or the browser’s print-to-file command to preserve the visible stamp and filename list. Do not include the request password, email code, or full private URL in a ticket.
6. If you return later, use the same browser or the emailed recipient URL. Recipient identity works across devices; anonymous history depends on a per-request visitor cookie that lasts up to 30 days.

<figure class="help-screenshot"><a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Public request receipt with a green successful-delivery stamp, received bytes, local time and short request reference." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>The inspected receipt capture shows the matching successful-delivery stamp. It does not show the current automatic-start controls or prove that every other row succeeded. Preserve the received filename list as well when you need a complete record. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Open full-size screenshot</a>.</figcaption></figure>

## Expected result

The saved evidence contains the accepted filenames, aggregate bytes, receipt time, and short request reference, without claiming rejected or failed items arrived.

**The receipt is page state plus the server’s prior-upload ledger, not an emailed or downloadable certificate.**
**Removing a prior upload permanently deletes that file and gives one request slot back.**

## Related guides

- [Upload to a request](/sharing/request-upload)
- [Troubleshoot a request](/sharing/troubleshoot-file-request)
