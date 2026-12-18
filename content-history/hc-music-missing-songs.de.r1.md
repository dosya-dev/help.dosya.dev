---
{
  "articleId": "hc-music-missing-songs",
  "locale": "de",
  "revision": 1,
  "title": "Fehlende oder falsch gruppierte Songs in Musik korrigieren",
  "summary": "Herausfinden, warum ein Song nicht in Musik erscheint, als Unbekannter Interpret angezeigt wird oder im falschen Album landet, und das über die Liste Fehlende Tags und die Tags der Datei beheben.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts und apps/api/src/pages/api/upload/[sessionId]/complete.ts quellengeprüft. Ob eine ersetzte Version eines Songs erneut auf Tags gelesen wird, wurde nicht bestätigt.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Song fehlt in Musik",
    "Unbekannter Interpret",
    "Unbekanntes Album",
    "fehlende Tags",
    "falsches Album",
    "Musik wird nicht angezeigt",
    "Songs erscheinen nicht"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
Musik baut seine Mediathek aus den Dateien in Dateien und den Tags darin auf. Fehlt ein Song oder steht er an der falschen Stelle, liegt die Ursache fast immer bei einem der folgenden Punkte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Vier Schritte: das Dateiformat prüfen, Fehlende Tags öffnen, Tags korrigieren und die Datei erneut hochladen, dann in Songs suchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die meisten fehlenden oder aufgeteilten Alben gehen auf die Tags in den Dateien zurück. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ein Song fehlt ganz in Musik

- **Das Format wird nicht unterstützt.** Musik spielt MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA und MKA. Andere Audiodateien bleiben in Dateien.
- **Er liegt unter Gelöscht.** Stellen Sie ihn wieder her, dann kehrt er zurück, auch in Playlists. Siehe [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted).
- **Sie können ihn nicht öffnen.** Musik folgt Ihrem Zugriff in Dateien. Ein beschränkter Ordner, ein gesperrter Ordner oder eine verborgene Datei hält einen Song aus Ihrer Mediathek fern.
- **Er ist gerade erst angekommen.** Uploads aus dosya erscheinen innerhalb von Sekunden. Dateien, die per Synchronisierung, SFTP, WebDAV, S3 oder Import hinzukommen, werden innerhalb weniger Minuten erfasst.
- **Die Mediathek ist sehr groß.** Jeder Workspace nutzt bis zu 10.000 Songs, die neuesten zuerst.

## Schritte

1. Öffnen Sie den Song in Dateien und vergleichen Sie seine Dateiendung mit der Liste oben.
2. Öffnen Sie in Musik **Songs** und geben Sie einen Teil des Titels oder Dateinamens in **In Songs suchen** ein.
3. Wählen Sie den Filter **Fehlende Tags**, um Songs zu sehen, deren Tags wir nicht finden oder lesen konnten.
4. Korrigieren Sie die Tags mit einem Tag-Editor auf Ihrem Computer, etwa dem in Ihrer Musik-App.
5. Laden Sie die korrigierte Datei erneut hoch, damit Musik die neuen Tags liest.
6. Suchen Sie erneut in **Songs** und prüfen Sie, dass Titel, Interpret und Album stimmen.

Musik ändert nie die Tags in Ihren Dateien, und **Album bearbeiten** auch nicht.

## Unbekannter Interpret oder Unbekanntes Album

Ein Song ohne Interpreten-Tag steht unter **Songs**, aber nicht unter **Interpreten**. Karten und Seiten, die einen Namen brauchen, zeigen **Unbekannter Interpret** oder **Unbekanntes Album**. Ergänzen Sie den fehlenden Tag in der Datei, um das zu beheben.

## Ein Album in mehrere aufgeteilt

Songs gehören nur dann zu einem Album, wenn Albumname und Albuminterpret übereinstimmen. Ein Gastinterpret auf einem Titel oder ein leicht abweichender Albumname erzeugt ein zweites Album. Geben Sie jedem Titel denselben Tag für den **Albuminterpreten**, etwa die Hauptband, und denselben Albumnamen. Groß- und Kleinschreibung sowie zusätzliche Leerzeichen spielen keine Rolle.

## Kein Cover oder kein Liedtext

Cover und Liedtexte stammen aus der Datei selbst. Betten Sie Bild oder Liedtext mit Ihrem Tag-Editor ein und laden Sie die Datei erneut hoch. Siehe [Fehlende Audiometadaten korrigieren](/files/audio-troubleshoot-missing-metadata).

## Erwartetes Ergebnis

Der Song steht unter **Songs**, gehört zum richtigen Album und Interpreten und erscheint nicht mehr unter **Fehlende Tags**.

## Weitere Anleitungen

- [Ihre Musik in dosya hören](/files/music-listen)
- [Ein Album in Musik erstellen oder die Alben aus Ihren Tags nutzen](/files/music-albums)
