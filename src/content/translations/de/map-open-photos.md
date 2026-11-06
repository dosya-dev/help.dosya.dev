---
{
  "articleId": "hc-map-open-photos",
  "locale": "de",
  "revision": 1,
  "title": "Fotos auf der dosya-Karte öffnen",
  "summary": "Öffnen Sie die Karte im Web, am Desktop oder in der Mobile-App. Unterscheiden Sie exakte EXIF-Markierungen von der ungefähren Upload-Herkunft und finden Sie fehlende Positionen.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx und apps/mobile/app/map.tsx geprüft. Dabei wurde kein Workspace in der Produktion geöffnet.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "Fotos auf der Karte öffnen",
    "Fotos auf der Karte",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
Die dosya-Karte kann Fotos anhand der GPS-Koordinaten in ihren EXIF-Metadaten anzeigen. Wenn der Workspace die Upload-Herkunft aufzeichnet, kann auch eine Datei ohne EXIF-GPS-Daten an einer ungefähren Position erscheinen.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="Karte öffnen: EXIF-Fotomarkierungen, ungefähre Upload-Herkunft und Scanstatus unterscheiden und fehlende Positionen untersuchen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie die Karte, prüfen Sie EXIF-Daten oder das Uploadnetz als Positionsquelle und warten Sie ausstehende Ortsscans ab, bevor Sie ein fehlendes Foto untersuchen. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie den richtigen Workspace und öffnen Sie **Karte**. Ihr Konto muss Mitglied sein, und Ihre Rolle muss den Aufruf der Dateiseite erlauben.
2. Warten Sie im Web oder auf dem Desktop, bis die Zähler neben der Karte stabil sind. **N mit Ortsangabe** steht für EXIF-GPS-Koordinaten, **Ungefähr: N** für Koordinaten aus der Upload-Herkunft und **N werden geprüft…** für die noch ausstehende Ortsextraktion.
3. Lassen Sie **Ungefähre Orte anzeigen** aktiviert, wenn Sie die Upload-Herkunft sehen möchten. Deaktivieren Sie die Option, wenn nur EXIF-Positionen angezeigt werden sollen.
4. Suchen Sie die Markierung des Fotovorschaubilds. Wählen Sie bei nah beieinanderliegenden Elementen die nummerierte Punktgruppe aus oder vergrößern Sie die Karte, bis das Foto einzeln angezeigt wird.
5. Wählen Sie die Fotomarkierung aus. Web und Desktop öffnen die Dateivorschau, die Mobile-App die Dateiseite des Elements.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Ansicht: Öffnen Sie die Karte auf einem iPhone oder Android-Gerät und wählen Sie eine einzelne Dateimarkierung aus." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Mobile-App verwendet einfache Markierungen. Eine ausgewählte Datei öffnet ihre eigene Seite statt eines Fotovorschaubilds auf der Karte. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die ausgewählte Datei wird anhand ihrer gespeicherten Position geöffnet. Web und Desktop zeigen Vorschaubilder für unterstützte Rasterdateien. Die Mobile-App übermittelt der Karte nur ID, Koordinate und Typ der Markierung. Die Abfrage in der Mobile-App bleibt fünf Minuten lang aktuell. Für eine neu gescannte Position müssen Sie die Karte möglicherweise nach Ablauf dieser fünf Minuten neu laden.

Die Kartenposition dient der Navigation und ist kein Nachweis für den Ort eines Ereignisses. EXIF-Koordinaten können vor dem Upload geändert worden sein. Ungefähre Markierungen können einen Proxy oder ein Netzwerk-Gateway abbilden.

## Fehlerbehebung

- **Ein neues Foto fehlt.** Wenn **N werden geprüft…** über null liegt, warten Sie den Ortsscan ab und laden Sie die Karte neu. Die Extraktion erfolgt nach dem Upload.
- **Es gibt nur ungefähre Markierungen.** Aktivieren Sie im Web oder auf dem Desktop **Ungefähre Orte anzeigen**. Die Workspace-Einstellungen können die Aufzeichnung und Anzeige der Upload-Herkunft deaktivieren.
- **Mobile zeigt eine leere Karte.** Die genaue Meldung lautet **Noch keine Fotos mit Geodaten**. Prüfen Sie eine lesbare Datei mit Positionsdaten im aktiven Workspace. Ausgeblendete, gelöschte und gesperrte Dateien erhalten keine Markierungen.
- **Mobile kann Markierungen nicht laden.** Stellen Sie bei **Ihre Karte ließ sich nicht laden.** die Verbindung wieder her und wählen Sie **Erneut versuchen**.

## Weitere Anleitungen

- [Dateien auf der Karte erkunden](/files/file-map)
- [Dateien in der Vorschau öffnen](/files/preview-files)
