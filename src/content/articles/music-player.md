---
{
  "articleId": "hc-music-player",
  "locale": "en",
  "revision": 1,
  "title": "Use the Music player and Now playing",
  "summary": "Control playback from the Music player bar, open Now playing for the queue and lyrics, use keyboard shortcuts and know how desktop and phone differ.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts and apps/api/src/pages/api/upload/[sessionId]/complete.ts. Lock-screen and system media controls were checked in code only; the phone player was not checked for lyrics.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "Now playing",
    "music player",
    "Up next",
    "music queue",
    "lyrics",
    "repeat one",
    "shuffle",
    "music keyboard shortcuts",
    "mini player"
  ]
}
---
When a song plays in Music, a player bar sits at the bottom of every Music page. Sound keeps playing while you move to other parts of dosya, and the Music row in the sidebar shows an equaliser so you can find your way back.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Four panels show the player bar, opening Now playing, switching to Up next and Lyrics, and using repeat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>The player bar stays at the bottom of every Music page; Now playing adds the queue and lyrics. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## The player bar

The bar has **Shuffle**, **Previous**, **Play** or **Pause**, **Next** and **Repeat**, a seek bar, a heart for Favourites, **Lyrics**, **Queue** and volume. Repeat cycles from repeat all to repeat one to off. Previous starts the song again if more than three seconds have played.

Select the cover to open **Now playing**.

## Steps

1. Start a song, an album or a playlist in Music.
2. Select the cover in the player bar to open **Now playing**.
3. Open the **Up next** tab to see the queue.
4. Open the **Lyrics** tab to read along.
5. Use the 15-second back and forward buttons or the waveform to jump.
6. Select **Back** and confirm the song keeps playing in the player bar.

## Lyrics

Lyrics come from the song file's own tags. Timed lyrics scroll with the song; plain lyrics show as text. A separate .lrc file next to the song is not used. If you see **No lyrics in this file**, the file does not carry them. See [Show synchronized or embedded lyrics](/files/audio-lyrics).

## Keyboard shortcuts

These work on Music pages while no dialog is open.

| Key | Action |
|---|---|
| Space or K | Play or pause |
| Left or Right arrow | Back or forward 5 seconds |
| J or L | Back or forward 15 seconds |
| Shift + Left or Right arrow | Previous or next song |
| M | Mute |

## In the apps

- **Desktop app:** the player bar is on every page, not only in Music, and **Open mini player** opens a small separate window. There is no Now playing page or lyrics view; shuffle is on list pages.
- **Phone app:** a full-screen player has shuffle and repeat. Music also plays in the car with CarPlay.

A song the browser cannot play is skipped. Switching workspace stops playback and clears the queue, because Music belongs to one workspace.

## Expected result

Playback carries on as you browse, the queue in **Up next** matches what you started, and the shortcuts respond on Music pages.

## Related guides

- [Listen to your music in dosya](/files/music-listen)
- [Use keyboard controls for audio playback](/files/audio-keyboard-controls)
