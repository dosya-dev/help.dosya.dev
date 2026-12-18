---
{
  "articleId": "hc-music-get-started",
  "locale": "en",
  "revision": 1,
  "title": "Listen to your music in dosya",
  "summary": "Open Music to play the songs you keep in Files, with albums and artists built from their tags, and learn which formats and folders count.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts and apps/api/src/pages/api/upload/[sessionId]/complete.ts. How long a large existing library takes to appear after Music is first opened was not measured on production.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Music",
    "music library",
    "play my music",
    "listen to music in dosya",
    "music player",
    "Listen now",
    "supported audio formats"
  ]
}
---
Music is a music player built from your files. We find the songs you keep in dosya and build albums and artists from their tags, so there is nothing to sort by hand. Songs stay where they are in Files.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Four panels show opening Music from the Files sidebar, reading the intro, browsing Listen now and playing a song." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Music finds the songs you already keep in Files and groups them by their tags. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- Music is part of every workspace that is not end-to-end encrypted. If you see **Music is not available in this workspace.**, it is switched off there. Contact support and we can check it.
- Your role needs **Access Music**. The built-in Owner, Admin, Member and Viewer roles have it.
- Music works in the web app, the desktop app and the phone app. Your playlists follow you between them, and into the car with CarPlay.

## Which songs appear

- **Formats:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA and MKA.
- **Folders:** every audio file in the workspace outside Deleted items, in any folder. You see only the songs you can open in Files.
- **Tags:** we read title, artist, album, album artist, track and disc number, year, genre and the embedded cover. A song with no title tag shows its file name.
- **Library size:** up to 10,000 songs per workspace. Above that, the newest uploads are used.

## Steps

1. In the Files sidebar, select **Music**. It sits just below Album.
2. On the intro, **All your music in one place**, select **Listen now**. Select **Add songs** first if you have no music yet.
3. Use the tabs: **Listen now**, **Playlists**, **Albums**, **Artists** and **Songs**.
4. Select a song, an album or a playlist to start playing.
5. Watch the player bar at the bottom. The Music row in the sidebar shows a small equaliser while something plays.
6. Check **Jump back in** on Listen now. The song you played should be first.

**Add songs** uploads only audio files and puts them in a top-level **Music** folder when you are allowed to create folders. Other files are skipped with **We left out the files that aren’t songs.** New uploads are read within seconds; songs that arrive another way, such as by sync or SFTP, show up within a few minutes.

## Listen now

- **Jump back in:** the last six things you played.
- **Made for you:** **Favourites**, **Recently added** (last 30 days), **Most played** (your last 30 days) and **Missing tags**.
- **Playlists**, **Your albums** and **From your song tags**, each with **See all**.

A play counts after 30 seconds of listening, or at the end of a shorter song.

## Expected result

Your songs appear under **Songs**, grouped into albums and artists by their tags, and play from any Music page.

## Related guides

- [Create, share and order playlists](/files/music-playlists)
- [Use the Music player and Now playing](/files/music-player)
- [Fix songs that are missing or grouped wrongly in Music](/files/music-missing-songs)
- [Browse your Dosya audio library in the car](/files/carplay-browse-library)
