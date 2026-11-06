---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "de",
  "revision": 1,
  "title": "Gleiche Namen nach einem Cloud-Import prüfen",
  "summary": "Prüfen Sie Ordnerzusammenführungen und gescheiterte Dateien gleichen Namens. Behalten Sie beide Quellen, bis die Inhaltsgleichheit feststeht.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/types.ts, apps/web/src/lib/cloud-import-toasts.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "Cloud-Import gleiche Namen prüfen",
    "Cloud-Importergebnis prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
Beachten Sie zwei Regeln: Bestehende, nicht gelöschte Ordner gleichen Namens unter demselben Elternordner werden zusammengeführt. Eine gleichnamige Datei im selben Zielordner blockiert dagegen die importierte Datei. Die Abschlussmeldung nennt Anzahlen, keine Konfliktnamen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="Notieren Sie die Fehlerzahl der Abschlussmeldung. Vergleichen Sie Quellkinder mit dem zusammengeführten dosya-Ordner. Prüfen Sie Größe, Datum und Inhalt jeder gleichnamigen Zieldatei. Benennen Sie bewusst um, importieren Sie nur fehlende Quellen und prüfen Sie die neue Kopie." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie die Fehlerzahl der Abschlussmeldung. Vergleichen Sie Quellkinder mit dem zusammengeführten dosya-Ordner. Prüfen Sie Größe, Datum und Inhalt jeder gleichnamigen Zieldatei. Benennen Sie bewusst um, importieren Sie nur fehlende Quellen und prüfen Sie die neue Kopie. <a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie vor dem Verlassen des Ergebnisses alle Abschlusszahlen, besonders die Fehlerzahl.
2. Öffnen Sie den importierten obersten Ordner. Suchen Sie Stellen, an denen ein Quellordnername schon vor dem Import in dosya bestand.
3. Vergleichen Sie die Quellkinder mit dem zusammengeführten Zielordner. Prüfen Sie Namen und öffnen Sie Inhalte, statt nur Anzahlen zu vergleichen.
4. Suchen Sie für jede fehlende Datei eine gleichnamige dosya-Zeile genau in diesem Ordner. Prüfen Sie Größe, Datum und Inhalt.
5. Behalten Sie Quelldatei und vorhandene dosya-Datei, bis Sie über Umbenennen der Quelle, Umbenennen des Ziels oder Behalten nur einer Fassung entschieden haben.
6. Importieren Sie nach einem eindeutigen Namen nur die fehlende Quelle. Öffnen Sie die zweite Datei zur Prüfung, bevor Sie andernorts etwas löschen.

Ein Namenskonflikt ist ein Elementfehler und keine Überschreibbestätigung. Es wird keine Konfliktkopie erzeugt. Wiederverwendete Ordner behalten Identität und Zeitstempel. Nur neue Ordner erhalten Dienstzeitstempel, soweit vorhanden. Dropbox liefert keine Ordnerzeitstempel.

## Erwartetes Ergebnis

Jede erwartete Quelldatei ist als geprüfte dosya-Kopie vorhanden oder durch einen Namenskonflikt erklärt. Keine vorhandene Datei wurde ersetzt. Die vereinten Kinder jedes zusammengeführten Ordners sind bewusst geprüft.

## Weitere Anleitungen

- [Importfortschritt verfolgen](/integrations/import-progress)
- [Ordnerstruktur prüfen](/integrations/cloud-import-verify-folders)
