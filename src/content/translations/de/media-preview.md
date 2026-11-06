---
{
  "articleId": "hc-media-preview",
  "locale": "de",
  "revision": 1,
  "title": "Bild-, Audio- und Videovorschau bedienen",
  "summary": "Sehen Sie Bilder und Videos in dosya an und spielen Sie Audiodateien ab. Lernen Sie die Steuerelemente und Browsergrenzen kennen und beheben Sie Fehler, ohne das Original zu ändern.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts und apps/mobile/src/viewer/useFilePreview.ts geprüft. Produktive Vorschauauslieferung nicht getestet, keine Produktivaktion. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts und packages/video-player/src/player.ts: Webvideo nutzt dosya-Steuerelemente, Zehn-Sekunden-Sprünge, Wiedergabegeschwindigkeit und Zeitachsen-Kommentarmarken statt nativer Browserleisten. Der Kopfdownload lädt weiter die aktuelle Version; historische Downloads nutzen Versionszeilenlinks. Ursprüngliches Datum der Gesamtprüfung beibehalten; keine Produktivmedienaktion.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "Bildvorschau",
    "Videovorschau",
    "Audiovorschau",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosya zeigt gespeicherte Medien, ohne die Dateidaten zu ersetzen. Eine Vorschau liest das Original oder eine erzeugte Miniaturansicht. Wiedergabe, Zoom, Wechsel der Wiedergabeposition und Bereichswechsel erzeugen keine neue Dateiversion.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Medienansicht von dosya mit Bildzoom, Browservideo, Audiowiedergabe und Originaldownload als Ausweichmöglichkeit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die passenden Steuerelemente für den Medientyp. Laden Sie die Datei herunter, wenn der Browser das gespeicherte Format nicht dekodieren kann. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie **Dateien** im betreffenden Workspace. Ordnerbeschränkungen, Ausblendungen und die Passwortprüfung einer **vollständigen Sperre** regeln weiterhin den Datenzugriff.
- Prüfen Sie Name, Endung, angezeigte Größe und Version. Unter **Versionen** lassen sich ältere Versionen öffnen; die Vorschau zeigt daher nicht zwingend die neuesten Dateidaten.
- Die Browserwiedergabe hängt von Container und Codec ab. dosya erkennt unter anderem PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC und HEIF. Dass eine Datei als Video oder Audio erkannt wird, garantiert nicht, dass jeder Browser sie dekodieren kann.

## Schritte

1. Wählen Sie eine Mediendatei unter **Dateien**, um sie im Vollbild zu öffnen. Wechseln Sie mit **Vorherige Datei**/**Nächste Datei** oder der linken/rechten Pfeiltaste durch die geladenen Dateien.
2. Nutzen Sie bei Bildern **Verkleinern**, **Vergrößern** und **An Bildschirm anpassen**. Der Zoom im Desktopbrowser reicht in 25-Prozent-Schritten von 25 % bis 300 %; **An Bildschirm anpassen** setzt ihn auf 100 % zurück. Auf schmalen Bildschirmen fehlen diese Aktionen im Kopfbereich.
3. Nutzen Sie bei Videos die Steuerelemente von dosya für Wiedergabe/Pause, Zeitachse, Lautstärke, Tempo und Vollbild sowie Zehn-Sekunden-Sprünge vor und zurück. Ob die Wiedergabe automatisch startet, hängt von den Browserregeln ab.
4. Nutzen Sie bei Audio **Abspielen**/**Pause**, Positionswahl, 15-Sekunden-Sprünge vor und zurück, Lautstärke und Wiedergabegeschwindigkeit. Über 80 MiB entfällt die Wellenformanalyse; ein einfacher Positionsregler bleibt.
5. Prüfen Sie Typ, Region, hochladende Person und Größe unter **Details**. Der Link **Herunterladen** im Kopfbereich lädt die aktuelle Version lokal. Das gilt auch bei einer älteren Vorschau. Nutzen Sie für ältere Dateidaten das Download-Symbol der Versionszeile in den Dateidetails unter **Dateien**.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Unterstütztes PNG in dosya, zentriert neben dem Dateibereich Details." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Name und Metadaten bleiben im Bildbereich sichtbar. Zoom ändert nur die Bildschirmdarstellung. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Dekodierungsfehler und Datenschutz

Bei Video-Dekodierungsfehlern meldet dosya **Dieser Browser kann dieses Video nicht dekodieren. Laden Sie es herunter und öffnen Sie es in einem Player wie VLC, der jedes Format dekodieren kann.** Audio nutzt **Dieser Browser kann dieses Audioformat nicht dekodieren. Laden Sie die Datei herunter, um sie in einer anderen App abzuspielen.** Scheitert eine HEIC-Miniaturansicht, erscheint das Dateisymbol, ohne das Original zu ändern.

Vorschauanfragen nutzen die angemeldete Sitzung. Downloads erzeugen lokale Kopien außerhalb der Speicherkontrollen von dosya. Späteres Löschen in der Cloud, Widerrufen oder Ersetzen entfernt diese Kopien nicht. **Bearbeiten** ändert dagegen Daten und kann eine neue Version hochladen. Öffnen Sie diese Funktion nicht, wenn Sie die Datei nur prüfen möchten.

## Erwartetes Ergebnis

Die Datei bleibt unverändert, während Sie in der unterstützten Ansicht zoomen, die Wiedergabeposition wählen und Medien abspielen. Kann der Browser die Datei nicht dekodieren, erscheint eine Download-Möglichkeit statt eines dauerhaft leeren Bereichs.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateien herunterladen](/uploading/download-files)

