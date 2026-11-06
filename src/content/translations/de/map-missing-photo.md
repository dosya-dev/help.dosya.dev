---
{
  "articleId": "hc-map-missing-photo",
  "locale": "de",
  "revision": 1,
  "title": "Fehlendes Foto auf der Karte prüfen",
  "summary": "Klären Sie, warum ein Foto auf der Karte fehlt: Prüfen Sie Scanstatus, GPS-Metadaten, ungefähre Upload-Herkunft, Filter, Sperren, Ausblendung, Löschung und Neuladen.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurde der Quellcode lokal anhand von apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx und apps/mobile/app/map.tsx geprüft. Das Verhalten in der Produktion wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "Foto fehlt auf der Karte",
    "Fotos auf der Karte",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Ein Foto erscheint nur auf der Karte, wenn dosya eine nutzbare Position dafür hat und das aktuelle Mitglied die Markierung sehen darf. Prüfen Sie nacheinander Metadaten, Verarbeitung, Sichtbarkeit und Filter.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten: Karte öffnen, Fotodetails prüfen, Ortsmetadaten bestätigen und die Karte bei fehlendem Foto neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Karten führen von der aktiven Karte über die Elementdetails und die Prüfung der Ortsmetadaten bis zum erneuten Öffnen nach der Verarbeitung. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Woher eine Markierung kommt**

dosya verwendet eingebettete EXIF-GPS-Daten des Bildes oder eine beim Upload aufgezeichnete, ungefähre Upload-Herkunft. Letztere kann den Standort eines Netzwerk-Gateways oder VPNs statt des Aufnahmeorts wiedergeben. Wenn die Aufzeichnung der Upload-Herkunft deaktiviert war und EXIF-GPS-Daten fehlen, hat dosya keine Position für eine Markierung.

## Schritte

1. Suchen Sie unter **Dateien** nach dem genauen Foto und prüfen Sie, ob es sich nicht im Papierkorb befindet. Notieren Sie Name, Ordner, Uploadzeit, Sperrzustand und ob das aktuelle Mitglied die Datei öffnen kann.
2. Öffnen Sie **Karte** im Browser. Wenn der Zähler **N werden geprüft…** über null liegt, warten Sie, bis der Ortsscan abgeschlossen ist, und laden Sie die Karte neu. Neu verarbeitete Bilder fehlen möglicherweise noch in der angezeigten Antwort.
3. Setzen Sie Ordner-, **Von**- und **Bis**-Filter zurück. Prüfen Sie **Ungefähre Orte anzeigen** separat, da **Zurücksetzen** diesen Schalter nicht ändert.
4. Prüfen Sie bei Kamerafotos das Original auf EXIF-GPS-Daten. Verkleinerte, exportierte oder aus Datenschutzgründen bereinigte Kopien können ihre EXIF-Koordinaten verlieren, auch wenn sie im Original vorhanden sind.
5. Prüfen Sie den Zugriff mit dem betroffenen Mitgliedskonto. Gelöschte, ausgeblendete und gesperrte Dateien erhalten keine Markierung. Die zugewiesene Stammgrenze kann Ordner bereits vor den Kartenfiltern ausschließen.


**Leerzustand lesen**

**Noch keine Fotos mit Geodaten** bedeutet: Es gibt keine sichtbaren Punkte und keine ausstehenden Scans. Die Meldungen **Noch keine Dateien oder Ordner mit Ortsangabe** und **Dateien werden auf Ortsangaben geprüft…** weisen auf laufende Verarbeitung hin. Wird **Keine Markierungen** mit dem Hinweis auf ungefähre Positionen angezeigt, blendet ein deaktivierter Schalter die Ergebnisse aus.

Die mobile Karte bietet keine Ordner- und Datumsfilter wie die Browserkarte und kann Antworten bis zu fünf Minuten wiederverwenden. Öffnen Sie die Karte nach dem Serverscan erneut oder prüfen Sie sie zuerst im Browser. Die Ortsanzeige verändert das Foto nicht. Das Ausblenden ungefährer Markierungen ändert nur die aktuelle Ansicht.

## Erwartetes Ergebnis

Nach der Verarbeitung erscheint das Foto mit EXIF-GPS-Daten oder zulässiger Upload-Herkunft, sofern die aktiven Filter passen und das Foto für das Mitglied sichtbar und entsperrt ist.

## Weitere Anleitungen

- [Dateien auf der Karte erkunden](/files/file-map)
- [Dateien in der Vorschau öffnen](/files/preview-files)
