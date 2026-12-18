---
{
  "articleId": "hc-album-create",
  "locale": "en",
  "revision": 1,
  "title": "Create and manage albums",
  "summary": "Make a gallery, trip, story or board album, add or upload photos, remove photos safely and delete an album without losing files.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* and apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. Behaviour of a private album folder seen by other members in Files was confirmed in code only, not on a live workspace.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "create album",
    "new album",
    "photo album",
    "delete album",
    "remove photo from album",
    "album kind",
    "trip album",
    "story album",
    "board album"
  ]
}
---
An album gathers photos and videos from anywhere in the workspace without moving them. You can make one for a trip, an event or a project, change how it looks later, and share it when you are ready.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Four panels show choosing an album kind, naming it, adding photos from the library and checking the finished album." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Adding photos only links them; uploading into an album saves the file in its own folder. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Choose a kind

When you select **New album**, the dialog asks how the album should look. You can change it any time with **Change kind**, and your photos stay the same.

- **Gallery:** every photo in a grid by date.
- **Trip:** a route map with photos by place. Photos without a location sit at the end under "No location".
- **Story:** big photos and captions, day by day. Owners and editors can add a caption of up to 280 characters to each photo.
- **Board:** a mosaic of ideas with no dates, newest upload first.

Making an album needs the permission to create folders, because each album gets its own folder (see below).

## Steps

1. In Album, open the **Albums** tab and select **New album**.
2. Pick Gallery, Trip, Story or Board.
3. Enter a **Name** (up to 120 characters) and, if you like, a description.
4. Select the create button, for example **Create gallery**, and the album opens.
5. Select **Add photos** to pick from your library, or **Upload** to send new photos from this computer.
6. Check the photo count in the header and open one photo to confirm it is the one you meant.

New albums are private. The dialog says **Only you see this album until you share it**. To share it, see [Share an album with your team or by link](/files/album-share).

## The album's folder

Each album has a folder in Files under **Albums**. While the album is private, the folder is simply called "Album", so its title stays hidden. When you first share the album, the folder takes the album's name.

- **Add photos** never moves or copies a file. The album points to the photo where it already lives.
- **Upload** saves new photos into the album's folder.
- The folder is an ordinary folder. Members who can open the Albums folder in Files can see the photos you upload into it, even while the album itself is private. Keep private photos in a restricted folder and add them to the album from there.

## Remove photos

Select photos in the album and choose **Remove from album**. The files stay in Files. Photos that live in the album's own folder cannot just be removed. A dialog titled **Stored in this album's folder** offers **Move out of this album**, which moves them to a folder you pick, or **Delete**, which moves them to Deleted items.

## Delete an album

Only the album's owner can delete it. Select the trash icon, then **Delete album**. The option **Keep the album's folder and its files** is ticked by default, so no photo is deleted. Untick it to move the folder to Deleted items as well. Any share links on the album stop working.

## When a member leaves

An owner or admin sees **Albums from people who left** on the Albums tab. Select **Take over** to become the album's owner so someone can rename, share or delete it again.

## Expected result

The album lists the photos you chose, each photo still opens from its original folder, and the card on the Albums tab shows **Only you see this album** until you share it.

## Related guides

- [Browse your photos and videos in Album](/files/album-photos)
- [See your photos by place and trip](/files/album-places)
- [Restoring deleted files and folders](/files/restore-deleted)
