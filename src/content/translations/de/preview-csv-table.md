---
{
  "articleId": "hc-preview-csv-table",
  "locale": "de",
  "revision": 1,
  "title": "CSV-Datei als Tabelle ansehen",
  "summary": "Lesen Sie durch Kommas, Semikolons oder Tabulatoren getrennte Daten als Tabelle. Beachten Sie 2-MB-Abruf und 300-Zeilen-Grenze. Laden Sie das vollständige Original herunter.",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/lib/csv-table.ts, apps/web/src/lib/helpers.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "CSV-Tabellenvorschau",
    "Dokument- und Datenvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
Die Webansicht erkennt `.csv` und `.tsv`, bevor sie allgemeine Textdateien prüft. Bei Zeilen mit erkannten Komma-, Semikolon- oder Tabulatortrennzeichen erscheint eine Tabelle. Ihre erste gelesene Zeile dient als Kopfzeile.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="CSV-Vorschau: CSV/TSV öffnen, frühe und späte Zeilen prüfen, bei 2-MB- oder Zeilengrenze herunterladen und Gesamtzahlen im Tabellenprogramm bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSV-Vorschau: CSV/TSV öffnen, frühe und späte Zeilen prüfen, bei 2-MB- oder Zeilengrenze herunterladen und Gesamtzahlen im Tabellenprogramm bestätigen. <a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Textvorschauen sind auf 2 MB begrenzt. Tabellen zeigen höchstens 300 Datenzeilen. Danach erscheint **+ _N_ weitere Zeilen. Laden Sie für den vollständigen Inhalt die Datei herunter.** Zellen bleiben einzeilig und können in engen Spalten verkürzt aussehen. Die Downloadbytes ändern sich nicht.

## Schritte

1. Öffnen Sie `.csv` oder `.tsv` in der Web-Dateiansicht.
2. Warten Sie die Tabelle ab. Vergleichen Sie die fett dargestellte Kopfzeile mit der ersten Quellzeile.
3. Prüfen Sie frühe und späte Zeilen, besonders Kommas oder Semikolons in Feldern mit Anführungszeichen, Tabulatoren, Zeilenumbrüche und leere Zellen.
4. Lesen Sie die Anzahl oben und bei mehr als 300 Datenzeilen den Hinweis darunter.
5. Wählen Sie **Herunterladen**, wenn die Datei größer als 2 MB ist, statt einer Tabelle Text erscheint oder Zeilen nicht angezeigt werden.
6. Öffnen Sie über **Herunterladen** die Datei im Tabellenprogramm und prüfen Sie Gesamtzeilen und Spalten vor der Analyse.

Der Parser unterstützt Felder mit Anführungszeichen und Komma-, Semikolon- oder Tabulatortrennung. Er prüft die erste Zeile. Bei Gleichstand hat Tabulator Vorrang vor Semikolon und Semikolon vor Komma. Ohne brauchbare Tabellenstruktur erscheint Text. Die Kürzung betrifft nur die Darstellung, nie gespeicherte Cloud-Zeilen.

## Erwartetes Ergebnis

Die Vorschau einer geeigneten CSV-/TSV-Datei zeigt eine Kopfzeile und bis zu 300 Datenzeilen. Kann die Vorschau nicht alles zeigen, weist sie auf weitere Zeilen hin. Das heruntergeladene Original bleibt vollständig.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Archiv prüfen](/files/archive-preview)
