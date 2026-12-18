---
{
  "articleId": "hc-album-get-started",
  "locale": "en",
  "revision": 1,
  "title": "Browse your photos and videos in Album",
  "summary": "Open Album, see every photo and video in the workspace by month and day, filter the timeline and add selected photos to an album.",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* and apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Timeline loading speed on very large workspaces and the phone-width web layout were not tested.",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "Album",
    "photo timeline",
    "see all my photos",
    "photos by date",
    "Photos tab",
    "screenshots filter",
    "videos filter",
    "photo gallery"
  ]
}
---
Album shows every photo and video in a workspace in one place, by date, person and place. It reads the files you already keep in Files. Your folders stay exactly as they are, and nothing is copied.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="Four panels show opening Album from the Files sidebar, moving to Photos, filtering the timeline and adding a selection to an album." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Album reads the photos already in your folders; nothing is moved or copied. <a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Album is part of every workspace that is not end-to-end encrypted. If you see **Album is not available in this workspace.**, the workspace has it switched off. Contact support and we can check it for you.
- Your workspace role needs the **Access Album** permission. Owner, Admin, Member and Viewer have it by default. See [Choosing built-in and custom workspace roles](/workspaces/roles).
- You see the photos you can open in Files. Folder restrictions, locked folders and hidden items still apply, so two members can see a different timeline.

## Where to find Album

- **Web and desktop app:** in the Files sidebar, select **Album**. It sits below Images and Personas. The tabs are Albums, Photos, People, Places and Archive.
- **Phone app:** open the Files menu and tap **Album**. On the phone, Photos is the first tab.

The first time you open Album in a browser, a welcome screen says **Your photos get a home** and counts the photos we found. Select **Show my photos** to go to the timeline. From the same screen you can upload photos, get the phone app for photo backup, or start a move from Google Photos.

## What shows in Photos

Photos lists photos and videos newest first, grouped by month and then by day. On a wide screen, a year and month scroller on the right jumps through time.

- **Photos:** JPG, PNG, HEIC, HEIF, WebP, AVIF, GIF, SVG, BMP and TIFF.
- **Videos:** MP4, MOV, M4V, WebM, MKV, AVI, 3GP, MPG and WMV.
- RAW camera files such as DNG or CR2 do not appear in the timeline. They stay in Files.
- A Live Photo shows as one tile when its still and its short video share a name and folder. See [Work with Live Photos and paired media](/files/live-photos).

Use the chips above the timeline to narrow it: **All**, **Favourites**, **Videos**, **Live** and **Screenshots**. Screenshots are PNG files whose name begins with "screenshot" or "screen shot".

## Steps

1. Select **Album** in the Files sidebar, then open the **Photos** tab.
2. Scroll the timeline or use the year and month scroller to reach the right day.
3. Pick a chip such as **Videos** or **Favourites** if you only want some items.
4. Select one or more photos. A bar at the bottom shows how many are selected.
5. Choose **Add to album**, then pick an album or type a name under **New album** and select **Create**.
6. Check the toast that names the album, then open that album to confirm the photos are there.

The same bar also offers **Archive**, **Add to favourites** and **Clear**. Right-click a photo for the usual Files menu plus **Add to album** and **Archive**.

## Expected result

The timeline matches what you can open in Files, minus anything you archived. Photos you add to an album stay in their original folders; the album only points to them.

## Related guides

- [Create and manage albums](/files/album-create)
- [Search your photos by person, place or date](/files/album-search)
- [Archive photos to tidy your timeline](/files/album-archive)
- [Import photos and files from Google Takeout](/integrations/google-takeout-import)
