---
{
  "articleId": "hc-music-playlists",
  "locale": "de",
  "revision": 1,
  "title": "Playlists erstellen, teilen und sortieren",
  "summary": "In Musik eine Playlist anlegen, Songs aus Dateien hinzufügen, umsortieren oder entfernen, sie mit Workspace-Mitgliedern teilen und löschen, ohne Songs zu verlieren.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts und apps/api/src/pages/api/upload/[sessionId]/complete.ts quellengeprüft. Dass ein aus Gelöscht wiederhergestellter Song in seine Playlist zurückkehrt, wurde aus den Abfragen abgeleitet, nicht getestet.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "Playlist",
    "Playlist erstellen",
    "Playlist teilen",
    "Playlist sortieren",
    "Playlist löschen",
    "Songs zur Playlist hinzufügen",
    "gemeinsame Playlist"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Eine Playlist ist Ihre eigene Liste von Songs aus dem ganzen Workspace. Die Songs bleiben in Dateien, wo sie sind. Die Liste verweist nur auf sie. Verschieben oder Umbenennen einer Datei beschädigt sie also nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Vier Schritte: eine Playlist erstellen, Songs aus Dateien hinzufügen, sie mit einer Rolle teilen und die Reihenfolge der Songs prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine Playlist verweist nur auf Songs. Die Dateien bleiben in Dateien, wo sie sind. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie in Musik unter Jetzt hören oder im Tab Playlists **Neue Playlist**.
2. Geben Sie einen Namen (bis zu 120 Zeichen) und bei Bedarf eine Beschreibung ein und wählen Sie **Erstellen**. Die neue Playlist öffnet sich.
3. Wählen Sie **Songs hinzufügen**. Durchsuchen Sie die Liste **Audio in Dateien**, haken Sie Songs an oder nutzen Sie **Alle auswählen** und wählen Sie dann die Schaltfläche zum Hinzufügen.
4. Ziehen Sie Zeilen, um die Reihenfolge zu ändern, oder nutzen Sie **Nach oben** und **Nach unten** im Menü einer Zeile.
5. Um einen Song zu entfernen, öffnen Sie das Menü seiner Zeile und wählen Sie **Aus Playlist entfernen**.
6. Wählen Sie **Abspielen** oder **Zufällig** und prüfen Sie, dass der erste Song der erwartete ist.

Songs, die schon in der Playlist sind, tragen die Markierung „In Playlist“ und lassen sich nicht doppelt hinzufügen. Eine Playlist fasst bis zu 5.000 Songs. Ist sie voll, sehen Sie **Die Playlist ist voll**.

## Eine Playlist teilen

Neue Playlists sind privat. Der Dialog zeigt **Nur Sie sehen diese Playlist, bis Sie sie teilen.** Auch Inhaber und Admins des Workspaces sehen Ihre privaten Playlists nicht.

1. Öffnen Sie die Playlist und wählen Sie **Teilen**. Nur ihr Inhaber kann sie teilen.
2. Fügen Sie Personen über Name oder E-Mail hinzu oder schalten Sie **Alle in diesem Workspace** ein.
3. Geben Sie jeder Person **Kann zuhören**, **Kann Songs hinzufügen** oder **Kann bearbeiten**.

Eine Playlist lässt sich mit bis zu 100 Personen teilen. Öffentliche Links für Playlists gibt es nicht. Wer einen Song in Dateien nicht öffnen kann, sieht ihn nicht, und die Playlist zeigt an, wie viele Songs verborgen sind.

Ändern zwei Personen gleichzeitig dieselbe Playlist, erscheint möglicherweise **Die Playlist wurde geändert. Wir haben sie neu geladen, versuchen Sie es erneut.** Wiederholen Sie Ihre Änderung an der frischen Fassung.

## Umbenennen oder löschen

Öffnen Sie **Weitere Aktionen** an der Playlist. **Umbenennen** steht dem Inhaber und Personen mit Bearbeitungsrecht offen. **Playlist löschen** ist nur für den Inhaber und fragt zuerst **Sind Sie sicher?**. Beim Löschen einer Playlist werden die Song-Dateien nie gelöscht.

## Auf dem Handy und am Desktop

- **Handy-App:** Sortieren Sie mit Nach oben und Nach unten um und nutzen Sie **Offline speichern**, um eine Playlist auf dem Handy zu behalten.
- **Desktop-App:** Schalten Sie bei einer Playlist **Auf diesem Mac behalten** ein, um sie ohne Verbindung abzuspielen. Behaltene Songs stehen unter **Auf diesem Mac**.

## Erwartetes Ergebnis

Die Playlist zeigt die Songs in Ihrer Reihenfolge, die Personen, mit denen Sie sie geteilt haben, sehen die passenden Bedienelemente, und die Song-Dateien bleiben unverändert.

## Weitere Anleitungen

- [Ihre Musik in dosya hören](/files/music-listen)
- [Ein Album in Musik erstellen oder die Alben aus Ihren Tags nutzen](/files/music-albums)
