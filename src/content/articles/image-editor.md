---
{
  "articleId": "hc-image-editor",
  "locale": "en",
  "revision": 1,
  "title": "Edit an image in the web app",
  "summary": "Open the browser image editor from a Dosya preview, crop or annotate the image, save a new version, and recover when loading or saving fails.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-10-15",
  "verification": "Source-reviewed on 2026-10-15 against apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, the upload session flow, and src/pages/image-editor.astro. The editor was not used against production files.",
  "related": ["hc-media-preview", "hc-version-history", "hc-preview-image-load-failure", "hc-web-command-search"],
  "keywords": ["online image editor", "edit image in cloud storage", "crop image online", "annotate image", "image version history", "browser photo editor"]
}
---
Dosya can edit a supported image from its web preview without a download-and-upload round trip. The editor includes crop, rotate, resize, annotation, drawing, filters, adjustments, stickers, and frames. A successful save uploads the result as a **new version of the same file**.

The web preview offers **Edit** for PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC, and HEIF names. Actual decoding still depends on the browser and the file bytes. TIFF and DNG do not open in this editor path.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Web image-editing map from opening a file preview through checking the newly saved version in the inspector." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirm the filename, make a bounded visual change, and verify the new version before sharing or deleting any earlier revision. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps: edit and save an image

1. Open **Files**, choose the intended workspace and folder, then select the image to open its preview.
2. Confirm the full filename and current version in the viewer before choosing **Edit** in the top bar.
3. Wait for the editor overlay to load the file, then use the relevant crop, rotate, annotation, filter, adjustment, sticker, or frame control.
4. Preview the complete image at an appropriate zoom and undo any accidental change before processing it.
5. Use the editor’s save or process action once, then wait for **Saved — Image saved as new version.**
6. Open the inspector’s **Versions** tab, select the newest entry, and compare it with the previous version before distributing the edited file.

## Save behavior and retention

The save process creates an upload session for the existing file ID and sends the rendered image bytes as another version. The filename remains attached to the same file record. Links and workspace placement therefore continue to point to that file while the latest preview changes.

Saving does not erase the previous bytes immediately. Use **Versions** to inspect or restore an earlier entry. Retention follows the account’s version policy: the newest ten versions are retained by default; Free keeps version history for seven days, while current paid-plan policy has no time limit. Storage and upload limits still apply to the newly rendered bytes.

Closing the editor with its X before processing discards unsaved editor state. If an edit matters, save it before closing or copy the intended settings somewhere you can reproduce them.

## Troubleshooting exact messages

**Editor unavailable — Image editor not available.** Refresh the page once and reopen the file. If the detailed message mentions a load failure or HTTP status, preserve it for support. Confirm the file extension is in the supported list and that the current account can read the original.

**Upload failed — Could not start upload.** The rendered output never began saving. Check upload permission, available storage, workspace policy, and any file lock before trying again.

**Save failed — Failed to save.** Keep the editor open if possible, verify connectivity and storage headroom, then retry only after confirming that no new version appeared. Repeating a completed save can create another version.

**The new preview looks unchanged.** Open **Versions** and compare the version number. Refresh the preview if the new entry exists but cached pixels remain visible.

## Expected result

The edited pixels appear in the latest preview, Versions contains a newer numbered entry, and the earlier image remains available for comparison or restoration while retention allows.

## Frequently asked questions

### Does editing create a separate file?

No. The processed image becomes a new version of the existing file. Use a copy workflow first when you need two independently named files.

### Can I restore the original image?

Yes, while that version remains within the account’s retention policy. Review the specific revision in Versions before restoring it.

## Related guides

- [Use image, audio and video preview controls](/files/media-preview-controls)
- [Use version history and restore an earlier version](/files/version-history)
- [Troubleshoot an image preview that will not load](/files/preview-image-load-failure)
- [Open global search with Command-K or Ctrl-K](/files/search-with-command-k)

