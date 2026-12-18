---
{
  "articleId": "hc-album-get-started",
  "locale": "de",
  "revision": 1,
  "title": "Fotos und Videos in Album durchsehen",
  "summary": "Album öffnen, alle Fotos und Videos des Workspaces nach Monat und Tag sehen, die Zeitleiste filtern und ausgewählte Fotos einem Album hinzufügen.",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* und apps/desktop/src/renderer/pages/album/AlbumLayout.tsx quellengeprüft. Nicht getestet wurden die Ladegeschwindigkeit der Zeitleiste in sehr großen Workspaces und die Web-Ansicht in Handybreite.",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "Album",
    "Foto-Zeitleiste",
    "alle meine Fotos ansehen",
    "Fotos nach Datum",
    "Tab Fotos",
    "Screenshots filtern",
    "nur Videos anzeigen",
    "Fotogalerie"
  ],
  "sourceRevision": 1,
  "sourceHash": "788b56b1aed2e86c3cd04a55110ac2762c89a158f954dd9a0e073609a8453c0f"
}
---
Album zeigt alle Fotos und Videos eines Workspaces an einem Ort, geordnet nach Datum, Person und Ort. Es liest die Dateien, die Sie ohnehin in Dateien ablegen. Ihre Ordner bleiben genau so, wie sie sind, und nichts wird kopiert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="Vier Schritte: Album über die Seitenleiste von Dateien öffnen, zu Fotos wechseln, die Zeitleiste filtern und eine Auswahl einem Album hinzufügen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Album liest die Fotos, die schon in Ihren Ordnern liegen. Nichts wird verschoben oder kopiert. <a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- Album gehört zu jedem Workspace, der nicht Ende-zu-Ende-verschlüsselt ist. Erscheint **Album ist in diesem Workspace nicht verfügbar.**, ist es im Workspace ausgeschaltet. Wenden Sie sich an den Support, dann prüfen wir das für Sie.
- Ihre Workspace-Rolle braucht die Berechtigung **Zugriff auf Album**. Inhaber, Admin, Mitglied und Betrachter haben sie standardmäßig. Siehe [Integrierte und benutzerdefinierte Workspace-Rollen wählen](/workspaces/roles).
- Sie sehen die Fotos, die Sie in Dateien öffnen können. Ordnerbeschränkungen, gesperrte Ordner und verborgene Elemente gelten weiterhin. Zwei Mitglieder können deshalb eine unterschiedliche Zeitleiste sehen.

## Wo Sie Album finden

- **Web und Desktop-App:** Wählen Sie in der Seitenleiste von Dateien **Album**. Es steht unter Bilder und Personas. Die Tabs heißen Alben, Fotos, Personen, Orte und Archiv.
- **Handy-App:** Öffnen Sie das Menü von Dateien und tippen Sie auf **Album**. Auf dem Handy ist Fotos der erste Tab.

Wenn Sie Album zum ersten Mal im Browser öffnen, erscheint ein Begrüßungsbildschirm mit **Ihre Fotos bekommen ein Zuhause** und der Zahl der gefundenen Fotos. Wählen Sie **Meine Fotos zeigen**, um zur Zeitleiste zu gelangen. Auf demselben Bildschirm können Sie auch Fotos hochladen, die Handy-App für die Fotosicherung holen oder einen Umzug aus Google Fotos starten.

## Was unter Fotos erscheint

Fotos listet Fotos und Videos mit den neuesten zuerst, gruppiert nach Monat und dann nach Tag. Auf einem breiten Bildschirm springen Sie mit einer Jahres- und Monatsleiste am rechten Rand durch die Zeit.

- **Fotos:** JPG, PNG, HEIC, HEIF, WebP, AVIF, GIF, SVG, BMP und TIFF.
- **Videos:** MP4, MOV, M4V, WebM, MKV, AVI, 3GP, MPG und WMV.
- RAW-Dateien aus der Kamera wie DNG oder CR2 erscheinen nicht in der Zeitleiste. Sie bleiben in Dateien.
- Ein Live Photo erscheint als eine Kachel, wenn Standbild und kurzes Video denselben Namen tragen und im selben Ordner liegen. Siehe [Live Photos und zusammengehörige Medien verwenden](/files/live-photos).

Mit den Chips über der Zeitleiste grenzen Sie sie ein: **Alle**, **Favoriten**, **Videos**, **Live** und **Screenshots**. Als Screenshots gelten PNG-Dateien, deren Name mit „screenshot“ oder „screen shot“ beginnt.

## Schritte

1. Wählen Sie in der Seitenleiste von Dateien **Album** und öffnen Sie dann den Tab **Fotos**.
2. Scrollen Sie durch die Zeitleiste oder springen Sie über die Jahres- und Monatsleiste zum gewünschten Tag.
3. Wählen Sie einen Chip wie **Videos** oder **Favoriten**, wenn Sie nur einen Teil sehen möchten.
4. Wählen Sie ein oder mehrere Fotos aus. Eine Leiste am unteren Rand zeigt, wie viele ausgewählt sind.
5. Wählen Sie **Ins Album**. Wählen Sie dann ein Album oder geben Sie unter **Neues Album** einen Namen ein und wählen Sie **Erstellen**.
6. Prüfen Sie die Meldung mit dem Namen des Albums und öffnen Sie das Album, um zu sehen, dass die Fotos darin sind.

Dieselbe Leiste bietet außerdem **Archivieren**, **Zu Favoriten hinzufügen** und **Zurücksetzen**. Ein Rechtsklick auf ein Foto öffnet das gewohnte Menü von Dateien, ergänzt um **Ins Album** und **Archivieren**.

## Erwartetes Ergebnis

Die Zeitleiste entspricht dem, was Sie in Dateien öffnen können, abzüglich allem, was Sie archiviert haben. Fotos, die Sie einem Album hinzufügen, bleiben in ihren ursprünglichen Ordnern. Das Album verweist nur auf sie.

## Weitere Anleitungen

- [Alben erstellen und verwalten](/files/album-create)
- [Fotos nach Person, Ort oder Datum suchen](/files/album-search)
- [Fotos archivieren und die Zeitleiste aufräumen](/files/album-archive)
- [Fotos und Dateien aus Google Takeout importieren](/integrations/google-takeout-import)
