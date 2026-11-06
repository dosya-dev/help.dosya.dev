---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "de",
  "revision": 1,
  "title": "Fehlende Coverbilder beheben",
  "summary": "Prüfen Sie bei fehlenden Coverbildern im mobilen Player die durch Wiedergabe gestartete Auswertung, unterstützte Tags, die 50 MiB-Dateigrenze und die 2 MiB-Bildgrenze.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts und apps/mobile/src/player/InfoSheet.tsx geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "Fehlendes Coverbild beheben",
    "Medienmetadaten prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
Coverbilder erscheinen nur, wenn der mobile Player ein unterstütztes eingebettetes Bild ausliest und im lokalen Metadaten-Cache speichert. Es gibt keinen Serverbefehl zum Erneuern des Coverbilds.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Helle Schrittfolge mit Wiedergabe des aktuellen Titels, Track info, Prüfung des eingebetteten Coverbilds und der korrigierten Version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Schrittfolge zeigt vollständig, wie Sie den aktuellen Titel, Track info, das eingebettete Coverbild und die korrigierte Version prüfen. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Voraussetzungen für Coverbilder**

Starten Sie die Wiedergabe, damit die App Audiodaten im Cache speichert und auswertet. Unterstützt sind ID3-Bilder in MP3 und Coverbilder in MP4-Containern. Die gesamte Audiodatei darf für die Tag-Auswertung höchstens 50 MiB groß sein. Eingebettete Bilder über 2 MiB ignorieren beide Parser.

## Schritte

1. Spielen Sie den gewünschten Titel mobil in dosya ab. Name, Größe und Änderungszeit müssen zur erwarteten Version passen.
2. Öffnen Sie **Titelinfo anzeigen**. Erscheinen Titel, Künstler oder Album ohne Bild, kann das Bild fehlen, zu groß oder fehlerhaft sein oder sich nicht in den lokalen Cache schreiben lassen.
3. Prüfen Sie die Originalaudiodatei in einem vertrauenswürdigen Tag-Editor. Betten Sie ein JPEG- oder PNG-Coverbild bis 2 MiB in den unterstützten Container ein.
4. Laden Sie die korrigierte Audiodatei als gewünschte neue oder Ersatzversion hoch. Die erneute Wiedergabe der alten Version ergänzt kein Coverbild, das in den Dateidaten fehlt.
5. Spielen Sie die aktuelle Version ab und öffnen Sie **Titelinfo anzeigen** erneut. Der Cache-Schlüssel enthält Datei-ID, Größe in Bytes, Änderungszeit und Parserversion. Geänderte Dateien werden daher neu ausgewertet.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png in der Browser-Vorschau mit geöffnetem File Details-Bereich." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der abgebildete Browserbereich hilft, Dateiidentität und Version zu prüfen. Das Coverbild erzeugt der mobile Audioparser nach Wiedergabestart. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn das Notensymbol bleibt**

Bei Dateien über 50 MiB wird die vollständige Tag-Auswertung bewusst übersprungen. Dateien in nicht unterstützten Containern lassen sich möglicherweise ohne eingebettetes Bild abspielen. Kann das Bild nicht lokal gespeichert werden, bleiben Text-Tags erhalten. Daher können Titel und Künstler neben dem Ersatzsymbol stehen. Eine Neuinstallation kann lokale Caches löschen, ergänzt aber kein fehlendes Coverbild im Original.

Im Screenshot der Browser-Vorschau ist keine Verarbeitung von Coverbildern zu sehen. Nutzen Sie ihn nur zur Prüfung der aktuellen Datei und Version, bevor Sie zum mobilen Player zurückkehren.

## Erwartetes Ergebnis

Ein unterstützter Titel bis 50 MiB zeigt sein eingebettetes JPEG- oder PNG-Coverbild bis 2 MiB, sobald die Wiedergabe eine erfolgreiche lokale Auswertung ausgelöst hat.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateidetails ansehen](/files/file-details)

