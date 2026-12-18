---
{
  "articleId": "hc-music-missing-songs",
  "locale": "en",
  "revision": 1,
  "title": "Fix songs that are missing or grouped wrongly in Music",
  "summary": "Find out why a song is not in Music, shows as Unknown artist or lands in the wrong album, and fix it with the Missing tags list and the file tags.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts and apps/api/src/pages/api/upload/[sessionId]/complete.ts. Whether a replaced version of a song is read again for tags was not confirmed.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "song missing in Music",
    "Unknown artist",
    "Unknown album",
    "missing tags",
    "wrong album",
    "music not showing",
    "songs not appearing"
  ]
}
---
Music builds its library from the files in Files and the tags inside them. When a song is missing or sits in the wrong place, the cause is almost always one of the checks below.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Four panels show checking the file format, opening Missing tags, fixing tags and re-uploading, then searching Songs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Most missing or split albums come from the tags inside the files. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## A song is not in Music at all

- **The format is not supported.** Music plays MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA and MKA. Other audio files stay in Files.
- **It is in Deleted items.** Restore it and it returns, including to playlists. See [Restoring deleted files and folders](/files/restore-deleted).
- **You cannot open it.** Music follows your access in Files. A restricted folder, a locked folder or a hidden file keeps a song out of your library.
- **It just arrived.** Uploads from dosya appear within seconds. Files added by sync, SFTP, WebDAV, S3 or an import are picked up within a few minutes.
- **The library is very large.** Each workspace uses up to 10,000 songs, newest first.

## Steps

1. Open the song in Files and check its extension against the list above.
2. In Music, open **Songs** and type part of its title or file name in **Search your songs**.
3. Select the **Missing tags** filter to see songs whose tags we could not find or read.
4. Fix the tags with a tag editor on your computer, for example the one in your music app.
5. Upload the corrected file again so Music reads the new tags.
6. Search **Songs** again and confirm the title, artist and album are right.

Music never changes the tags in your files, and **Edit album** does not either.

## Unknown artist or Unknown album

A song with no artist tag is listed under **Songs** but not under **Artists**. Cards and pages that need a name show **Unknown artist** or **Unknown album**. Add the missing tag to the file to fix it.

## One album split into several

Songs join one album only when the album name and the album artist match. A guest artist on one track, or a slightly different album name, makes a second album. Give every track the same **album artist** tag, such as the main band, and the same album name. Capital letters and extra spaces do not matter.

## No cover or no lyrics

Covers and lyrics come from inside the file. Embed the artwork or lyrics with your tag editor and upload the file again. See [Fix missing audio metadata](/files/audio-troubleshoot-missing-metadata).

## Expected result

The song is listed under **Songs**, sits in the right album and artist, and no longer appears under **Missing tags**.

## Related guides

- [Listen to your music in dosya](/files/music-listen)
- [Make an album in Music or use the albums from your tags](/files/music-albums)
