---
{
  "articleId": "hc-music-albums",
  "locale": "de",
  "revision": 1,
  "title": "Ein Album in Musik erstellen oder die Alben aus Ihren Tags nutzen",
  "summary": "Die zwei Arten von Alben in Musik verstehen, ein eigenes Album mit Cover und Angaben erstellen und wissen, dass das Bearbeiten Ihre Song-Dateien nie verändert.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts und apps/api/src/pages/api/upload/[sessionId]/complete.ts quellengeprüft. Die Optionen zum Löschen eines Albums wurden aus dem Quellcode von Desktop- und Handy-App gelesen. Die Dialoge auf Desktop und Handy wurden nicht geöffnet.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "Musikalbum",
    "Album aus Tags",
    "Album erstellen",
    "Album bearbeiten",
    "Albumcover",
    "EP",
    "Single",
    "Ihre Alben"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
Der Tab **Alben** in Musik hat zwei Bereiche. Sie sehen ähnlich aus, funktionieren aber unterschiedlich.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Vier Schritte: der Tab Alben, ein Album erstellen, Songs hinzufügen und die Albumangaben prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alben aus Ihren Tags entstehen automatisch. Ihre Alben erstellen und bearbeiten Sie selbst. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

- **Aus Ihren Song-Tags** entstehen automatisch aus den Tags für Album und Albuminterpret in Ihren Dateien. Sie lassen sich weder bearbeiten noch teilen oder umsortieren. Um eines zu ändern, ändern Sie die Tags in den Dateien selbst.
- **Ihre Alben** sind Alben, die Sie oder ein Teammitglied mit **Neues Album** erstellt haben. Sie bestimmen Cover, Angaben, Songs und wer es sehen darf.

## Wie Tag-Alben gruppiert werden

Songs gehören zu einem Album, wenn sie denselben Albumnamen und denselben Albuminterpreten haben, oder denselben Interpreten, wenn kein Albuminterpret gesetzt ist. Groß- und Kleinschreibung sowie zusätzliche Leerzeichen werden ignoriert. Titel stehen in der Reihenfolge von CD und Titelnummer. Songs ohne Album-Tag gehören zu keinem Tag-Album, erscheinen aber weiterhin unter **Songs**. Siehe [Fehlende oder falsch gruppierte Songs in Musik korrigieren](/files/music-missing-songs).

## Schritte

1. Öffnen Sie in Musik **Jetzt hören** oder **Alben** und wählen Sie **Neues Album**. Ist die Schaltfläche ausgegraut, kann Ihre Rolle keine Alben erstellen, weil sie keine Ordner erstellen darf.
2. Fügen Sie ein Cover, einen Titel und einen Interpreten hinzu.
3. Wählen Sie einen Typ: Album, EP, Single, Live, Mixtape oder Compilation. Ergänzen Sie bei Bedarf Erscheinungsdatum, Genre und Beschreibung.
4. Fügen Sie Songs hinzu und wählen Sie, wer das Album sehen darf: nur Sie, ausgewählte Personen oder alle im Workspace.
5. Speichern Sie und öffnen Sie das Album unter **Ihre Alben**.
6. Prüfen Sie die Titelreihenfolge und wählen Sie **Abspielen**, um den ersten Song zu bestätigen.

## Was Bearbeiten ändert

**Album bearbeiten** ändert nur das Album in dosya. Die Tags in Ihren Song-Dateien bleiben gleich. Die Songs erscheinen also weiterhin auch in ihrem ursprünglichen Tag-Album. Wenn Sie ein Album umbenennen, wird auch sein Ordner umbenannt.

Jedes selbst erstellte Album bekommt in Dateien einen eigenen Ordner unter **Musik**, benannt nach dem Album.

## Ein Album löschen

- **Web-App:** Beim Löschen eines Albums bleiben sein Ordner und die Songs darin erhalten.
- **Desktop- und Handy-App:** Sie wählen **Album löschen, Ordner behalten** oder **Album und Ordner löschen**. Die zweite Option verschiebt den Ordner mit seinen Songs nach Gelöscht, wo Sie ihn wiederherstellen können.

## Erwartetes Ergebnis

Ihr Album erscheint unter **Ihre Alben** mit Ihrem Cover und Ihrer Reihenfolge, und die Tag-Alben entsprechen weiterhin den Tags in den Dateien.

## Weitere Anleitungen

- [Ihre Musik in dosya hören](/files/music-listen)
- [Playlists erstellen, teilen und sortieren](/files/music-playlists)
- [Audiotitel und Interpreten aus Metadaten lesen](/files/audio-metadata)
