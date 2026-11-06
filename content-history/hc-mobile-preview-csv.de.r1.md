---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "de",
  "revision": 1,
  "title": "CSV-Daten mobil ansehen",
  "summary": "Lesen Sie CSV- oder TSV-Daten mobil bis zur Vorschaugrenze von 200 KiB. Beachten Sie die Trennzeichenerkennung und die 300-Zeilen-Anzeigegrenze und prüfen Sie vollständige Daten sicher.",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/CsvStage.tsx, apps/mobile/src/viewer/csvTable.ts und apps/mobile/src/viewer/stages/TextStage.tsx geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile CSV-Vorschau",
    "Mobile Dokumentvorschau",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
CSV und TSV erscheinen nur als direkte Tabelle, wenn die deklarierte Größe höchstens 200 × 1.024 Bytes beträgt und der Inhalt mindestens zwei Zeilen und zwei Spalten enthält.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="CSV-Vorschau: Größengrenze, Trennzeichenerkennung, Zeilen- und Spaltenzahl, Scrollen in zwei Richtungen, 300-Zeilen-Grenze und externe Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSV-Vorschau: Prüfen Sie die Eignung der Datei, lesen Sie Zeilen- und Spaltenzahl, scrollen Sie auf beiden Achsen, prüfen Sie Kürzungs- oder Ausweichmeldungen und kontrollieren Sie extern. <a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Dosya erkennt Komma, Semikolon oder Tabulator in der ersten Zeile außerhalb von Anführungszeichen. Felder in Anführungszeichen dürfen Trennzeichen und Zeilenumbrüche enthalten; verdoppelte Anführungszeichen dienen der Maskierung.

## Schritte

1. Öffnen Sie CSV oder TSV und prüfen Sie Dateiname, Größe, Sperrmarkierung und Tabellenkopf.
2. Lesen Sie **_N_ Zeilen × _M_ Spalten**. Die Zeilenzahl zählt den Tabellenkopf nicht mit.
3. Scrollen Sie horizontal zu weiteren Spalten und vertikal durch die angezeigten Datenzeilen.
4. Vergleichen Sie Kopfzeile und markante Werte mit der Quelle, die die Datei erzeugte.
5. Bei **+ _N_ weitere Zeilen. Datei speichern, um alle Zeilen anzuzeigen.** ist die Vorschau nur eine Stichprobe.
6. Speichern Sie die Datei, wenn erlaubt. Öffnen Sie sie vor Entscheidungen, die jede Zeile oder ungekürzte lange Zellen benötigen, in einer Tabellenkalkulations-App.

### Darstellungsgrenzen

Die Tabelle zeigt höchstens 300 Datenzeilen nach der Kopfzeile. Sie nennt trotzdem die gesamte gelesene Zeilenzahl und ausgelassene Zeilen. Spaltenbreiten werden aus der Kopfzeile und den ersten 20 angezeigten Zeilen geschätzt und auf 72 bis 208 Pixel begrenzt. Jede Zelle zeigt eine Zeile.

Ohne erkennbares Trennzeichen, bei nur einem Datensatz oder nur einer Spalte erscheint die Textansicht mit Zeilennummern. Eine führende Excel-Byte-Reihenfolgemarkierung wird vor dem Einlesen entfernt.

Dateien über 200 KiB werden nicht in JavaScript eingelesen. Bei erlaubtem Download wird **Aufs Handy speichern** zur Hauptaktion. Zu große CSVs mit reinem Lesezugriff sind nicht exportierbar; beziehen Sie sie vom Inhaber mit anderen Zugriffsbedingungen.

## Erwartetes Ergebnis

Geeignete strukturierte Daten erscheinen als in zwei Richtungen scrollbare Tabelle mit tatsächlicher Zeilen- und Spaltenzahl. Ungeeignete Formen erscheinen als Text. Für Zeilen jenseits von 300 oder lange gekürzte Zellen ist ausdrücklich die Originaldatei nötig.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Mobil herunterladen](/files/mobile-download-file)
