---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "de",
  "revision": 1,
  "title": "Den Ordnerbaum eines Archivs prüfen",
  "summary": "Öffnen Sie die Archivhierarchie sicher. Verstehen Sie abgeleitete Ordner und bereinigte Pfade. Nutzen Sie Filter und Listengrenzen, bevor Sie verschachtelte Einträge öffnen.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts und apps/api/src/lib/container/iso/directory.ts geprüft. Die Archivindexierung im Produktivbetrieb wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "Archivordnerbaum prüfen",
    "Archivprüfung und Entpackdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
Die Archivansicht bildet aus Verzeichniseinträgen eine sichere Hierarchie. Ordner bleiben zunächst eingeklappt. Angezeigt werden ausdrücklich gespeicherte Ordner und übergeordnete Ordner, die sich aus verschachtelten Eintragspfaden ergeben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Archivbaum prüfen: Container öffnen, jeweils eine Ordnerebene aufklappen, gelieferte Einträge filtern und vor dem Öffnen den ganzen bereinigten Pfad prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Archivbaum prüfen: Container öffnen, jeweils eine Ordnerebene aufklappen, gelieferte Einträge filtern und vor dem Öffnen den ganzen bereinigten Pfad prüfen. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Die Browseransicht erkennt ZIP sowie ISO-9660-Inhalte in `.iso`- oder `.img`-Dateien. EPUB und CBZ nutzen eigene Ansichten.
- Die Liste liest Archivverzeichnisbereiche, statt Eintragsdaten zu entpacken. Die Prüfung verändert keine Daten.
- Prüfen Sie die gewählte Dateiversion. Indexantworten können 3.600 Sekunden im privaten Cache bleiben. Die Versionsnummer gehört zur Anfrage.

## Schritte

1. Öffnen Sie den Container unter **Dateien**. Warten Sie auf Eintragszahl, Archivgröße und Containerart über **Archivinhalte**.
2. Öffnen Sie den ersten Ordner und dann jeweils eine weitere Ebene. Nutzen Sie bei Tastaturfokus auf einer Ordnerzeile Enter oder die Leertaste.
3. Vergleichen Sie jedes übergeordnete Pfadsegment, bevor Sie eine Datei wählen. Ordner stehen vor Dateien. Namen werden natürlich und ohne Berücksichtigung der Groß-/Kleinschreibung sortiert. Zahlenfolgen wie `2` und `10` bleiben lesbar.
4. Nutzen Sie bei langen Hierarchien **Einträge filtern**. Der Filter öffnet die nötigen übergeordneten Ordner für Treffer, durchsucht aber nur Einträge, die der Server bereits geliefert hat.
5. Prüfen Sie vor Vorschau, Download oder Speichern der gewünschten Datei ihre vollständige Position, Größe und Verfügbarkeitsmarkierung.


### Darstellung der Pfade

Umgekehrte Schrägstriche werden zu `/`. Leere Segmente sowie `.`- und `..`-Segmente entfallen. Steuerzeichen und bidirektionale Formatierungszeichen werden aus Anzeigenamen entfernt. So kann ein abgeleiteter Ordner erscheinen, obwohl kein eigener Verzeichniseintrag dafür existiert. Eintragsaktionen nutzen den numerischen Serverindex. Der angezeigte Pfad beschreibt daher die Hierarchie und ist kein lokales Entpackziel.

Die ZIP- und ISO-Verzeichnisverarbeitung endet jeweils bei 20.000 Einträgen und einem Datenbudget von 16 MiB. Für alle dekodierten Namen zusammen gelten 2 MiB. ISO-Durchläufe erlauben höchstens 400 Verzeichnislesevorgänge. **Die ersten X von Y Einträgen werden angezeigt.** bedeutet, dass der Baum unvollständig ist. Bei **Archiv ist zu groß für die Inhaltsliste.** müssen Sie das Original herunterladen und mit einem vertrauenswürdigen lokalen Archivwerkzeug öffnen.

## Erwartetes Ergebnis

Die geöffneten Zeilen zeigen den gewünschten Eintrag in seiner vollständigen bereinigten Hierarchie. Bloßes Öffnen, Filtern und Auswählen von Knoten erzeugt keine entpackten Dateien und ändert das Quellobjekt nicht.

## Weitere Anleitungen

- [Archiv vor dem Entpacken prüfen](/files/archive-preview)
- [Verschachtelte Archivpfade prüfen](/files/archive-review-nested-paths)

