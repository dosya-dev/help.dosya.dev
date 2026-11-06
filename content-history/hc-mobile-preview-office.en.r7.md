---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "en",
  "revision": 7,
  "title": "Preview an Office document on mobile",
  "summary": "Preview Office files on mobile through the server PDF conversion, understand the 50 MiB source cap, and recover from preparation or access failures.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-10-14",
  "verification": "Source-reviewed locally on 2026-10-14 against apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts. Production behavior was not exercised; this revision is awaiting publication. Narrow source check on 2026-10-23: Verified apps/mobile/src/files/fileUrl.ts and apps/mobile/src/viewer/useFilePreview.ts request preview-pdf without a historical version parameter; the mobile Versions screen offers restore, not selection for preview. Confirmed 50 * 1024 * 1024 source/PDF byte ceilings in apps/api/src/pages/api/files/[id]/preview-pdf.ts and apps/api/src/lib/onlyoffice/convert.ts. Removed the inspected generic workflow illustration that repeated the obsolete 50 MB unit; task steps retained. Original full-article review date retained; no production conversion.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobile preview office",
    "Mobile document previews",
    "Dosya help",
    "cloud storage"
  ]
}
---
Dosya mobile previews supported Office files by asking the server to convert the current file version to PDF. The viewer is read-only: editing remains in the web editor, and a full-lock, view-only, hidden, or otherwise inaccessible file is not converted.

Supported Office formats include DOCX, XLSX, PPTX and the older DOC, XLS and PPT families accepted by the conversion service. The source must be 50 MiB (52,428,800 bytes) or smaller, and the converted PDF has the same 50 MiB limit. A current-version conversion may be cached. The mobile Office preview requests the current version; opening mobile Version history does not select an older rendition for preview.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Four steps for opening an Office document, waiting for conversion, and recovering from size or preparation failures." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Open the current Office file, wait for its PDF conversion, then use the specific download or retry guidance if preparation stops. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. Open **Files** in the intended workspace and select the Office document by its full name.
2. If Dosya shows a lock badge, use an allowed download path instead; the PDF conversion route cannot accept full-lock or view-only source bytes, even after the mobile password gate is cleared.
3. Wait while the stage says **Preparing preview…**; mobile checks again every 3 seconds and allows 20 preparation attempts.
4. When the PDF appears, move through its pages and confirm a heading or value from the source document.
5. If the stage says **This file is too large to preview. Download it instead.**, use the download action; the source exceeded 50 MiB or the converted PDF exceeded 50 MiB.
6. For **This file type cannot be previewed** or **Could not prepare a preview for this file**, confirm access and format, then download the original or retry after the service recovers.

A 503 response means conversion is still in flight, not that the document is broken. After 20 checks—about one minute plus request time—the mobile client stops polling and says the preview is taking too long. Unsupported formats return their own download guidance; missing, hidden, locked, and other failures use the generic preparation message.

## Expected result

The supported document opens as a readable PDF for its current version. If conversion cannot produce that PDF, the viewer ends in a specific size, type, timeout, or preparation state and leaves the original available for download.

## Related guides

- [Browse files on mobile](/files/mobile-browse-files)
- [Download on mobile](/files/mobile-download-file)
