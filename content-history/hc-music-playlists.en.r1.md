---
{
  "articleId": "hc-music-playlists",
  "locale": "en",
  "revision": 1,
  "title": "Create, share and order playlists",
  "summary": "Make a playlist in Music, add songs from Files, reorder or remove them, share it with workspace members and delete it without losing songs.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts and apps/api/src/pages/api/upload/[sessionId]/complete.ts. Whether a song restored from Deleted items returns to its playlist was inferred from the queries, not tested.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "playlist",
    "create playlist",
    "share playlist",
    "reorder playlist",
    "delete playlist",
    "add songs to playlist",
    "collaborative playlist"
  ]
}
---
A playlist is your own list of songs from anywhere in the workspace. Songs stay where they are in Files. A list only points to them, so moving or renaming a file does not break it.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Four panels show creating a playlist, adding songs from Files, sharing it with a role and checking the song order." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A playlist only points to songs; the files stay where they are in Files. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Steps

1. In Music, select **New playlist** on Listen now or on the Playlists tab.
2. Enter a name (up to 120 characters) and, if you like, a description, then select **Create**. The new playlist opens.
3. Select **Add songs**. Search the **Audio in Files** list, tick songs or use **Select all**, then select the add button.
4. Drag rows to change the order, or use **Move up** and **Move down** in a row's menu.
5. To remove a song, open its row menu and choose **Remove from playlist**.
6. Select **Play** or **Shuffle**, then check that the first song is the one you expected.

Songs already in the playlist are marked "In playlist" and cannot be added twice. A playlist holds up to 5,000 songs; if it fills up, you see **This playlist is full**.

## Share a playlist

New playlists are private. The dialog says **Only you see this playlist until you share it.** Workspace owners and admins cannot see your private playlists either.

1. Open the playlist and select **Share**. Only its owner can share.
2. Add people by name or email, or turn on **Everyone in this workspace**.
3. Give each person **Can listen**, **Can add songs** or **Can edit**.

A playlist can be shared with up to 100 people. There are no public links for playlists. Someone who cannot open a song in Files does not see it, and the playlist tells them how many songs are hidden.

If two people change the same playlist at once, you may see **This playlist changed. We reloaded it, so try again.** Repeat your change on the fresh copy.

## Rename or delete

Open **More actions** on the playlist. **Rename** is open to the owner and editors. **Delete playlist** is for the owner only, and asks **Are you sure?** first. Deleting a playlist never deletes the song files.

## On the phone and desktop

- **Phone app:** reorder with Move up and Move down, and use **Save offline** to keep a playlist on the phone.
- **Desktop app:** switch on **Keep on this Mac** on a playlist to play it without a connection. Kept songs are listed under **On this Mac**.

## Expected result

The playlist shows the songs in your order, the people you shared it with see the right controls, and the song files are untouched.

## Related guides

- [Listen to your music in dosya](/files/music-listen)
- [Make an album in Music or use the albums from your tags](/files/music-albums)
