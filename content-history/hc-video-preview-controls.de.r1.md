---
{
  "articleId": "hc-video-preview-controls",
  "locale": "de",
  "revision": 1,
  "title": "Videovorschau bedienen",
  "summary": "Spielen Sie eine Videovorschau in dosya ab und wählen Sie die Wiedergabeposition. Beachten Sie die Dekodierungsgrenzen im Browser und mobil und beheben Sie Wiedergabeprobleme.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx und apps/mobile/src/viewer/videoSupport.ts geprüft. Produktives Streaming nicht getestet, keine Produktivaktion. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts und packages/video-player/src/player.ts: Webvideo nutzt dosya-Steuerelemente, Zehn-Sekunden-Sprünge, Wiedergabegeschwindigkeit und Zeitachsen-Kommentarmarken statt nativer Browserleisten. Der Kopfdownload lädt weiter die aktuelle Version; historische Downloads nutzen Versionszeilenlinks. Ursprüngliches Datum der Gesamtprüfung beibehalten; keine Produktivmedienaktion.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Videovorschau bedienen",
    "Medien- und Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
Die Webansicht spielt gespeicherte Videos mit den Steuerelementen von dosya und der Browserdekodierung ab. dosya erkennt MP4, MOV, AVI, MKV, WebM, WMV und FLV anhand der Endung. Ob die Wiedergabe funktioniert, hängt von Browser, Betriebssystem und Codec im Container ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Videovorschau vom Öffnen einer benannten Datei über Positionswahl und Dauerprüfung zum Download nach Dekodierungsfehler." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Warten Sie auf das erste Videobild und die geladene Dauer, bevor Sie sich auf die Zeitachse oder zeitbezogene Kommentare verlassen. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Prüfen Sie Name und Version im Kopfbereich der Vorschau. Eine ältere Vorschau streamt diese Version, ohne unbemerkt zur aktuellen zu wechseln.
- Sorgen Sie für genügend Bandbreite für Bereichsanfragen. Mobil gilt die Streaming-URL 3.600 Sekunden, damit große Dateien nicht nach den üblichen fünf Minuten die Freigabe verlieren.
- Entsperren Sie vollständig gesperrte Dateien zuerst. Nur-ansehen-Dateien erlauben die Vorschau über die authentifizierte Rohdatenroute. Speichern ist jedoch nicht möglich, wenn die Sperrregel Downloads verbietet.

## Schritte

1. Öffnen Sie das Video unter **Dateien**. Im Web versucht dosya, es automatisch zu starten, und bietet Wiedergabe/Pause, Zeitachse, Lautstärke, Wiedergabegeschwindigkeit und Vollbild. Mit Zehn-Sekunden-Sprüngen vor und zurück wiederholen Sie kurze Abschnitte.
2. Starten oder pausieren Sie die Wiedergabe, ziehen Sie die Zeitachse zu einer Szene und ändern Sie die Lautstärke oder wechseln Sie ins Vollbild. Warten Sie, bis die Dauer geladen ist, bevor Sie die Zeitachse nutzen.
3. Wählen Sie eine vorhandene Kommentarmarke auf der Web-Zeitachse. Der Player springt zur betreffenden Stelle, pausiert und öffnet den passenden Kommentar.
4. Warten Sie mobil auf das erste Bild. Nach 15 Sekunden ohne Bild meldet der native Player **Wird noch geladen** und bietet Aktionen zum Wiederholen oder Speichern.
5. Nutzen Sie bei Fehlern im Web **Herunterladen** oder mobil **Aufs Handy speichern**. Öffnen Sie die erlaubte lokale Kopie mit einem kompatiblen Player. Der Download im Web-Kopfbereich lädt auch bei einer älteren Vorschau die aktuelle Version. Nutzen Sie für ältere Dateidaten das Download-Symbol der Versionszeile in den Dateidetails unter **Dateien**.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Dateivorschau von dosya mit Kopfbereich und Informationsbereich neben der Medienvorschau." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Im gemeinsamen Kopfbereich der Vorschau können Sie die Datei prüfen und herunterladen, auch wenn der eingebettete Videodekodierer den Inhalt ablehnt. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Plattformverhalten und Fehler

Im Web erscheint **Dieser Browser kann dieses Video nicht dekodieren. Laden Sie es herunter und öffnen Sie es in einem Player wie VLC, der jedes Format dekodieren kann.** Der Browser hat Container oder Codec abgelehnt. Das allein bedeutet nicht, dass die gespeicherten Dateidaten beschädigt sind.

iOS behandelt MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB und TS als von AVPlayer nicht unterstützt. Ein Build mit dem VLC-Modul von dosya kann geeignete vorsignierte Dateien an VLC übergeben. Für einen Nur-ansehen-Rohdatenstream ist das nicht möglich: VLC kann den nötigen Autorisierungsheader nicht anhängen. Android versucht zuerst den nativen Player.

Wiedergabe und Positionswahl ändern keine gespeicherten Daten und laden keine Version hoch. Speichern erzeugt eine Gerätekopie, die dosya später nicht entfernen kann.

## Erwartetes Ergebnis

Bei kompatiblen Dateien erscheinen ein Videobild, eine endliche Dauer, eine bedienbare Zeitachse und Tonregler. Bei Dekodierungsfehlern oder ausbleibendem ersten Bild wird eine konkrete Abhilfe angezeigt. Die Cloud-Datei bleibt unverändert.

## Weitere Anleitungen

- [Medienvorschau bedienen](/files/media-preview-controls)
- [Dateivorschau](/files/preview-files)

