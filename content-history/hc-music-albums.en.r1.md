---
{
  "articleId": "hc-music-albums",
  "locale": "en",
  "revision": 1,
  "title": "Make an album in Music or use the albums from your tags",
  "summary": "Understand the two kinds of albums in Music, make your own album with a cover and details, and know that editing it never changes your song files.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts and apps/api/src/pages/api/upload/[sessionId]/complete.ts. Album deletion choices were read from desktop and mobile source; the desktop and phone dialogs were not opened.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "music album",
    "album from tags",
    "make an album",
    "edit album",
    "album cover",
    "EP",
    "single",
    "Your albums"
  ]
}
---
The **Albums** tab in Music has two sections. They look alike but work differently.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Four panels show the Albums tab, creating an album, adding songs and checking the album details." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Albums from your tags are built for you; Your albums are ones you make and edit. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

- **From your song tags** are built for you from the album and album artist tags in your files. You cannot edit, share or reorder them. To change one, change the tags in the files themselves.
- **Your albums** are albums you or a teammate made with **New album**. You choose the cover, the details, the songs and who can see it.

## How tag albums are grouped

Songs join one album when they share an album name and an album artist, or the artist when there is no album artist. Capital letters and extra spaces are ignored. Tracks are listed in disc and track order. Songs with no album tag are not in any tag album, but they still appear under **Songs**. See [Fix songs that are missing or grouped wrongly in Music](/files/music-missing-songs).

## Steps

1. In Music, open **Listen now** or **Albums** and select **New album**. If it is greyed out, your role cannot make albums because it cannot create folders.
2. Add a cover, a title and an artist.
3. Pick a type: Album, EP, Single, Live, Mixtape or Compilation, and add a release date, genre and description if you like.
4. Add songs, then choose who can see it: only you, chosen people or everyone in the workspace.
5. Save, then open the album from **Your albums**.
6. Check the track order and select **Play** to confirm the first song.

## What editing changes

**Edit album** changes only the album in dosya. The tags inside your song files stay the same, so the songs still group under their original tag album too. Renaming an album also renames its folder.

Each album you make gets its own folder in Files under **Music**, named after the album.

## Delete an album

- **Web app:** deleting an album keeps its folder and the songs in it.
- **Desktop and phone apps:** you choose **Delete album, keep its folder** or **Delete album and its folder**. The second option moves the folder and its songs to Deleted items, where you can restore them.

## Expected result

Your album appears under **Your albums** with your cover and order, and the tag albums keep matching the tags in the files.

## Related guides

- [Listen to your music in dosya](/files/music-listen)
- [Create, share and order playlists](/files/music-playlists)
- [Read audio title and artist metadata](/files/audio-metadata)
