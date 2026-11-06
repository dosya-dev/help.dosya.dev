---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "de",
  "revision": 1,
  "title": "Vorschaumetadaten mit Dateidetails vergleichen",
  "summary": "Vergleichen Sie Vorschau und Dateidetails anhand von Name, Größe, Art und Version. Dekodierte Abmessungen oder die Dauer gelten nur für die jeweilige Ansicht.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx und apps/web/src/components/file-detail-panel.tsx geprüft. Produktivverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "Vorschau und Dateidetails vergleichen",
    "Medienmetadaten prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
Vorschaumetadaten und **Dateidetails** liefern unterschiedliche Informationen. Vergleichen Sie zuerst die gemeinsamen Felder zur Dateiidentität. Abmessungen und Dauer stammen aus dem Dekodierer der jeweiligen Ansicht.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Dunkle vierstufige Darstellung mit Files, Vorschaumetadatenvergleich, Prüfung unter File details und Aktualisieren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Karten zeigen: Mediendatei öffnen, Name, Kennung, Größe, Typ und Zeitstempel vergleichen, beide Ansichten prüfen und das Ergebnis erneut öffnen. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was die einzelnen Ansichten wissen**

Der Dateidatensatz liefert Name, Größe in Bytes, Art, Zeitstempel und Version. Die mobile Bildansicht kann nach dem Dekodieren die natürlichen Abmessungen ergänzen, die Videoansicht nach dem Laden des Wiedergabestatus die Dauer. Diese Medienwerte sind keine allgemeinen Felder der Dateien-API. Auch der Browserbereich **Details** garantiert diese Angaben nicht.

## Schritte

1. Wählen Sie unter **Dateien** die genaue Datei. Notieren Sie vor dem Öffnen Name, Ordner und aktuelle Version.
2. Vergleichen Sie in der Vorschau Name, Typbezeichnung, Größe und Erstellungsdatum mit dem Listeneintrag. Warten Sie, bis die Medien geladen sind, bevor Sie fehlende Maße oder Dauer beurteilen.
3. Öffnen Sie **Dateidetails** im verfügbaren Client. Vergleichen Sie Dateiidentität, Speichergröße, Zeitstempel und Version mit der Vorschau.
4. Bildmaße und Videodauer stammen aus dem Dekodierer. Je nach Format, Netzwerk oder Plattformdekodierer können diese Angaben fehlen. Das allein bedeutet nicht, dass der Dateidatensatz beschädigt ist.
5. Weichen gemeinsame Felder ab, aktualisieren Sie die Liste und öffnen Sie die aktuelle Version erneut. Nach dem Umbenennen, Ersetzen oder einem Versionswechsel kann eine veraltete Ansicht ältere Metadaten zeigen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png in der Browser-Vorschau mit Details rechts." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die tatsächliche Browser-Vorschau mit Details zum Vergleich von Dateiidentität und Speichermetadaten. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Häufige Abweichungen klären**

Die Größe gibt die gespeicherte Byte-Zahl an, nicht Bildabmessungen oder Videolänge. Erstellungs- und Änderungsdatum haben unterschiedliche Bedeutungen. Bei HEIC kann die mobile Ansicht eine erzeugte Ableitung dekodieren. Die angezeigten Maße entsprechen daher nicht zwingend den Pixelmaßen des Originals.

Die Vorschau überschreibt keine Datei. Kehren Sie bei der falschen Version zum Datensatz zurück und wählen Sie die gewünschte Version. Laden Sie kein Duplikat hoch, nur um die Anzeige zu aktualisieren.

## Erwartetes Ergebnis

Anhand gemeinsamer Felder lässt sich prüfen, dass Vorschau und Details dieselbe Datei und aktuelle Version zeigen. Abmessungen oder Dauer erscheinen nur, wenn die jeweilige Ansicht sie dekodiert.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateidetails ansehen](/files/file-details)

