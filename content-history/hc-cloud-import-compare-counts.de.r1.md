---
{
  "articleId": "hc-cloud-import-compare-counts",
  "locale": "de",
  "revision": 1,
  "title": "Elementzahlen eines Cloud-Imports vergleichen",
  "summary": "Vergleichen Sie beim Cloud-Import die Zahlen zu ermittelten, fertig übertragenen, gescheiterten und übersprungenen Dateien. Prüfen Sie danach die gelieferten Dateien im Workspace-Stamm.",
  "category": "integrations",
  "articleSlug": "cloud-import-compare-counts",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts im Quellcode geprüft. Keine Produktionsimporte ausgeführt.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "Cloud-Import Anzahlen vergleichen",
    "Cloud-Speicher-Migration Gesamtzahlen",
    "Gescheiterte importierte Dateien",
    "Übersprungene Cloud-Elemente"
  ],
  "sourceRevision": 5,
  "sourceHash": "0cadde83dad13cb24ba73bd2482a08cafbabcd7ed08357ea7bbc2327bc6a3cd8"
}
---
Die Zahl neben **ausgewählt** zählt markierte Wurzelelemente in der Dienstauswahl, nicht die später gelieferten Dateien. Ein gewählter Ordner kann viele Nachfahren enthalten. dosya ermittelt erst diesen Teilbaum und legt dann die Dateigesamtzahl für die Übertragung fest.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp" alt="Abgleich eines Cloud-Imports: ausgewählte Wurzelelemente, ermittelte Dateien, fertige Dateien, gescheiterte Dateien und übersprungene, nicht unterstützte Einträge." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie Übertragungszahlen nach der Ermittlung ab. Zählen Sie nicht unterstützte, übersprungene Einträge getrennt von der Gesamtzahl unterstützter Dateien. <a href="/screenshots/cloud-import-compare-counts-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bedeutung der einzelnen Zahlen

- **N ausgewählt** zählt markierte Dateien und Ordner aus Google Drive, OneDrive oder Dropbox. Ein Ordner zählt als ein Wurzelelement, selbst mit Tausenden Dateien. Pro Anfrage sind höchstens **500** Wurzelelemente erlaubt.
- **Import wird vorbereitet. Bisher gefundene Dateien: N** zählt die bisher ermittelten Dateien. Der Balken bleibt bewusst unbestimmt, da die endgültige Gesamtzahl noch fehlt.
- **Importierte Dateien: C von T** bedeutet: Die Ermittlung ist fertig. `T` umfasst unterstützte direkt gewählte und in gewählten Ordnern gefundene Dateien.
- Fertige Dateien wurden geliefert. **Fehler** zählt unterstützte, nicht gelieferte Dateien. Gewöhnliche Übertragungsfehler sind nach dem dritten Fehlschlag endgültig. Richtlinienablehnungen oder eine Sicherungssperre am Ziel können sofort zum Fehler führen.
- Übersprungene, nicht unterstützte Diensteinträge aus der Ordnersuche werden separat gezählt. Sie gehören nicht zu `T`.

Für unterstützte Dateien gilt daher **completed + failed = total**. Addieren Sie übersprungene Elemente nicht zu `total`. Die Anzahl markierter Wurzelelemente in der Dienstauswahl muss keiner dieser Zahlen entsprechen.

## Schritte

1. Notieren Sie vor **Importieren** die Fußzeile **N ausgewählt · Import nach den Workspace-Stamm** und welche markierten Einträge Ordner sind.
2. Beobachten Sie nach **Import gestartet** die aktive Karte. Warten Sie bei **Import wird vorbereitet.** auf die Ermittlung, statt die wechselnde Zahl mit der Ordnerzahl des Dienstes zu vergleichen.
3. Notieren Sie `T`, sobald **Importierte Dateien: C von T** erscheint. Die Seite lädt aktive Auftragsdaten alle **5 Sekunden** neu.
4. Lassen Sie die App bis zur Abschlussmeldung offen. **Abgeschlossener Import** nennt die fertige Anzahl und ergänzt übersprungene und gescheiterte Anzahlen, falls sie nicht null sind.
5. Prüfen Sie mit dem notierten `T`: `completed + failed` muss `T` entsprechen. Notieren Sie `skipped` separat.
6. Öffnen Sie **Dateien** im aktiven Workspace-Stamm. Zählen Sie repräsentative gelieferte Dateien in jedem importierten Wurzelordner. Vergleichen Sie Namen und Pfade mit dem Dienstkonto.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="dosya-Dateiansicht nach einem Google Drive-Import zum Vergleich gelieferter Elemente mit notierten Importzahlen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie am Zielbaum, ob die Abschlussmeldung tatsächlich gelieferten Dateien entspricht, besonders bei gemeldeten Fehlern oder Übersprüngen. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Scheinbar widersprüchliche Zahlen

Abgeschlossene Aufträge verschwinden aus der aktiven Fortschrittskarte. Die Browser-UI hat keine dauerhafte Ergebnisansicht für frühere Zahlen. Halten Sie daher die laufende Gesamtzahl und Abschlussmeldung fest. Prüfen Sie bei verpasster Meldung das Ziel. Leiten Sie keine Gesamtzahl aus **N ausgewählt** ab.

Diensteigene Dokumente können **Import als .pdf**, `.xlsx`, `.docx` oder `.pptx` zeigen. Zählen Sie die exportierte dosya-Datei nur einmal, nicht Quelle und konvertierte Ausgabe. Eine gleichnamige Zieldatei wird nicht still überschrieben: Das Element zählt schließlich zu **Fehler**. Nicht unterstützte Einträge mit **Import nicht möglich** sind nicht direkt markierbar. Nicht unterstützte Nachfahren gewählter Ordner zählen zu **übersprungen**.

Ein Abbruch stoppt die übrige Arbeit, macht fertige Dateien aber nicht rückgängig. Auch ein gescheiterter Auftrag kann frühere Erfolge im Ziel hinterlassen. Prüfen Sie den Cloud-Baum vor einer Wiederholung: Ein neuer Import ist ein neuer Auftrag, keine atomare Wiederholung des alten Ergebnisses.

## Erwartetes Ergebnis

Die notierte Gesamtzahl unterstützter Dateien entspricht fertigen plus gescheiterten Dateien. Übersprungene Elemente sind separat dokumentiert. Der Zielbaum enthält die als fertig gezählten Dateien. Jede Abweichung ist einem benannten gescheiterten, übersprungenen, exportierten oder schon gelieferten Element zugeordnet, nicht der ursprünglichen Wurzelauswahlzahl.

## Weitere Anleitungen

- [Importfortschritt verfolgen](/integrations/import-progress)
- [Ordnerstruktur prüfen](/integrations/cloud-import-verify-folders)
