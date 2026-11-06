---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "de",
  "revision": 1,
  "title": "Unsichere oder verschachtelte Archivpfade prüfen",
  "summary": "Prüfen Sie bereinigte Archivpfade, abgeleitete Ordner, gleiche Namen und unsichere verschachtelte Einträge vor jeder Vorschau oder Kopie aus dem Container.",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/lib/archive-tree.ts, apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/pages/api/files/[id]/archive/save.ts und apps/web/src/lib/archive-save.ts geprüft. Entpacken im Produktivbetrieb wurde nicht getestet.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "Verschachtelte Archivpfade prüfen",
    "Archivprüfung und Entpackdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
Archivnamen können tiefe Hierarchien, gleiche Basisnamen, umgekehrte Schrägstriche, Steuerzeichen oder scheinbare Pfadwechsel enthalten. dosya bereinigt den angezeigten Baum und adressiert Aktionen per Verzeichnisindex.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="Verschachtelte Archive prüfen: ganze bereinigte Hierarchie vergleichen, per Serverindex wählen, sichere Inhalte ansehen und heruntergeladene Daten isolieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verschachtelte Archive prüfen: ganze bereinigte Hierarchie vergleichen, per Serverindex wählen, sichere Inhalte ansehen und heruntergeladene Daten isolieren. <a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Erfragen Sie beim Absender möglichst den erwarteten Aufbau des Archivinhalts.
- Nutzen Sie für Downloads unbekannter Inhalte einen isolierten lokalen Ordner. Öffnen Sie keine unbekannten ausführbaren Dateien, nur weil die Archivansicht sie auflistet.
- **In dosya speichern** erstellt ein neues Cloud-Objekt; **Herunterladen** eine lokale Kopie.

## Schritte

1. Öffnen Sie das Archiv und die Ordner schrittweise. Vergleichen Sie die ganze Hierarchie, nicht nur den letzten Dateinamen.
2. Achten Sie auf unerwartete Einträge derselben Ebene, wiederholte Namen, eingebettete Archive, ausführbare Dateiendungen oder große Unterschiede zwischen komprimierter und unkomprimierter Größe.
3. Beachten Sie die Bereinigung der Ansicht: `\` wird `/`; leere, `.`- und `..`-Segmente entfallen. Steuer- und bidirektionale Formatierungszeichen werden entfernt. Fehlende übergeordnete Ordner können aus den Pfaden abgeleitet werden.
4. Wählen Sie nur die Zeile, deren bereinigter Pfad und Größe zum erwarteten Eintrag passen. dosya sendet dessen numerischen Verzeichnisindex an den Eintragsendpunkt, keinen vom Client festgelegten Entpackpfad.
5. Nutzen Sie zuerst unterstützte Vorschauen. Bietet die Ersatzkarte **Diese Datei herunterladen**, speichern Sie die Datei im isolierten Ordner. Prüfen oder scannen Sie sie vor dem Verschieben mit einem geeigneten lokalen Werkzeug.


### Wirkung und Grenzen der Pfadbehandlung

Der numerische Index verhindert, dass präparierte Namen wie `../../report.pdf` über den Pfad einen Servereintrag oder ein Ziel auswählen. Beim Speichern in dosya wird der gewählte Zielordner separat übergeben. Der Server prüft den entstehenden Dateinamen. Das verhindert Pfadmanipulationen über die Archivansicht, beweist aber nicht, dass die Daten harmlos sind.

Beim Entpacken eines Ordners bleibt die geprüfte Hierarchie geeigneter Dateien erhalten. Verschlüsselte Einträge und nicht unterstützte ZIP-Verfahren werden übersprungen. Bereits gespeicherte Dateien werden bei Abbruch oder späteren Fehlern nie stillschweigend zurückgenommen. Das Speichern ganzer Ordner ist auf 500 geeignete Dateien begrenzt. Bevorzugen Sie bei unbekannten Archiven einzelne geprüfte Einträge.

## Erwartetes Ergebnis

Sie können angeben, welche bereinigte Baumzeile dem gewünschten Eintrag entspricht und warum Vorschau, Download oder Speichern vertretbar ist. Die Prüfung ändert weder das Quellarchiv noch vertrauenswürdige lokale Dateien.

## Weitere Anleitungen

- [Archivordnerbaum prüfen](/files/archive-inspect-folder-tree)
- [Archiveintrag in dosya speichern](/files/archive-save-entry)

