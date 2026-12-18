---
{
  "articleId": "hc-music-get-started",
  "locale": "de",
  "revision": 1,
  "title": "Ihre Musik in dosya hören",
  "summary": "Musik öffnen, um die Songs aus Dateien abzuspielen, mit Alben und Interpreten aus ihren Tags, und erfahren, welche Formate und Ordner zählen.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts und apps/api/src/pages/api/upload/[sessionId]/complete.ts quellengeprüft. Wie lange eine große bestehende Mediathek nach dem ersten Öffnen von Musik braucht, bis sie erscheint, wurde in der Produktion nicht gemessen.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Musik",
    "Musikmediathek",
    "meine Musik abspielen",
    "Musik in dosya hören",
    "Musik-Player",
    "Jetzt hören",
    "unterstützte Audioformate"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
Musik ist ein Musik-Player, der aus Ihren Dateien entsteht. Wir finden die Songs, die Sie in dosya ablegen, und bilden aus ihren Tags Alben und Interpreten. Von Hand sortieren müssen Sie nichts. Die Songs bleiben in Dateien, wo sie sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Vier Schritte: Musik über die Seitenleiste von Dateien öffnen, die Einführung lesen, Jetzt hören durchsehen und einen Song abspielen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Musik findet die Songs, die schon in Dateien liegen, und gruppiert sie nach ihren Tags. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- Musik gehört zu jedem Workspace, der nicht Ende-zu-Ende-verschlüsselt ist. Erscheint **Musik ist in diesem Workspace nicht verfügbar.**, ist Musik dort ausgeschaltet. Wenden Sie sich an den Support, dann prüfen wir das.
- Ihre Rolle braucht **Zugriff auf Musik**. Die integrierten Rollen Inhaber, Admin, Mitglied und Betrachter haben diese Berechtigung.
- Musik funktioniert in der Web-App, der Desktop-App und der Handy-App. Ihre Playlists begleiten Sie zwischen den Apps und mit CarPlay auch ins Auto.

## Welche Songs erscheinen

- **Formate:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA und MKA.
- **Ordner:** jede Audiodatei im Workspace außerhalb von Gelöscht, in jedem Ordner. Sie sehen nur die Songs, die Sie in Dateien öffnen können.
- **Tags:** Wir lesen Titel, Interpret, Album, Albuminterpret, Titel- und CD-Nummer, Jahr, Genre und das eingebettete Cover. Ein Song ohne Titel-Tag zeigt seinen Dateinamen.
- **Größe der Mediathek:** bis zu 10.000 Songs pro Workspace. Darüber hinaus werden die neuesten Uploads verwendet.

## Schritte

1. Wählen Sie in der Seitenleiste von Dateien **Musik**. Es steht direkt unter Album.
2. Wählen Sie in der Einführung **Ihre ganze Musik an einem Ort** die Option **Jetzt hören**. Haben Sie noch keine Musik, wählen Sie zuerst **Songs hinzufügen**.
3. Nutzen Sie die Tabs: **Jetzt hören**, **Playlists**, **Alben**, **Interpreten** und **Songs**.
4. Wählen Sie einen Song, ein Album oder eine Playlist, um die Wiedergabe zu starten.
5. Achten Sie auf die Player-Leiste am unteren Rand. Während etwas läuft, zeigt die Zeile Musik in der Seitenleiste einen kleinen Equalizer.
6. Prüfen Sie **Weiterhören** unter Jetzt hören. Der gespielte Song sollte an erster Stelle stehen.

**Songs hinzufügen** lädt nur Audiodateien hoch und legt sie in einen Ordner **Musik** auf oberster Ebene, sofern Sie Ordner erstellen dürfen. Andere Dateien werden mit **Dateien, die keine Songs sind, haben wir ausgelassen.** übersprungen. Neue Uploads werden innerhalb von Sekunden gelesen. Songs, die auf anderem Weg ankommen, etwa per Synchronisierung oder SFTP, erscheinen innerhalb weniger Minuten.

## Jetzt hören

- **Weiterhören:** die letzten sechs Dinge, die Sie gespielt haben.
- **Für Sie:** **Favoriten**, **Zuletzt hinzugefügt** (letzte 30 Tage), **Meistgespielt** (Ihre letzten 30 Tage) und **Fehlende Tags**.
- **Playlists**, **Ihre Alben** und **Aus Ihren Song-Tags**, jeweils mit **Alle ansehen**.

Eine Wiedergabe zählt nach 30 Sekunden Hören oder am Ende eines kürzeren Songs.

## Erwartetes Ergebnis

Ihre Songs erscheinen unter **Songs**, nach ihren Tags in Alben und Interpreten gruppiert, und lassen sich von jeder Seite in Musik abspielen.

## Weitere Anleitungen

- [Playlists erstellen, teilen und sortieren](/files/music-playlists)
- [Den Musik-Player und „Wiedergabe läuft“ nutzen](/files/music-player)
- [Fehlende oder falsch gruppierte Songs in Musik korrigieren](/files/music-missing-songs)
- [dosya-Mediathek in CarPlay durchsuchen](/files/carplay-browse-library)
