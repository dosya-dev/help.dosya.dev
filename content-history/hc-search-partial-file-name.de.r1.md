---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "de",
  "revision": 1,
  "title": "Datei anhand eines Namensteils finden",
  "summary": "Suchen Sie nach einem beständigen Namensteil ohne Beachtung der Groß-/Kleinschreibung. Die Kopfzeilensuche braucht zwei Zeichen. Prüfen Sie mögliche Treffer anhand ihrer Metadaten.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts und apps/web/src/lib/search/match.ts lokal im Quellcode geprüft. Das Verhalten im Produktivbetrieb wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "nach einem Teil des Dateinamens suchen",
    "Dateisuche im Detail",
    "dosya Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Verwenden Sie einen möglichst markanten Namensteil, etwa einen Projektcode, ein seltenes Wort oder einen Datumsabschnitt. dosya findet diesen Text an jeder Stelle des Dateinamens. Platzhalter sind nicht nötig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Nach einem Namensteil suchen: Geben Sie mindestens zwei markante Zeichen des Dateinamens ein, grenzen Sie die Suche auf Dateien ein, vergleichen Sie die Metadaten und prüfen Sie den enthaltenden Ordner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nach einem Namensteil suchen: Geben Sie mindestens zwei markante Zeichen des Dateinamens ein, grenzen Sie die Suche auf Dateien ein, vergleichen Sie die Metadaten und prüfen Sie den enthaltenden Ordner. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Dateisuche in der Kopfzeile startet ab zwei Zeichen; äußere Leerzeichen zählen dabei nicht mit. Vor der Abfrage wartet sie 250 ms. Sie verwendet eine SQL-Teilzeichenfolgensuche ohne Beachtung der Groß- und Kleinschreibung. Prozentzeichen und Unterstriche gelten als Text, nicht als Platzhalter.

## Schritte

1. Prüfen Sie vor der Suche nach einem Namensteil, welcher Workspace aktiv ist. Wählen Sie einen markanten Abschnitt mit mindestens zwei Zeichen.
2. Geben Sie diesen Teil des Dateinamens ein. Lassen Sie temporäre Konfliktzusätze weg, wenn Sie sich bei ihnen unsicher sind.
3. Wählen Sie die Ergebnisgruppe **Dateien**. Öffnen Sie die vollständige Ergebnisseite, wenn das kompakte Menü zu wenige Treffer zeigt.
4. Fügen Sie nur dann ein `ext:_type_`-Token am Anfang oder Ende hinzu, wenn Sie die Dateiendung kennen.
5. Vergleichen Sie bei möglichen Treffern den Namen, die Größe, die hochladende Person und den Erstellungszeitpunkt.
6. Öffnen Sie den enthaltenden Ordner und die Details in der Vorschau, bevor Sie die ausgewählte Datei ändern oder teilen.

Bei nur einem Zeichen sendet die Kopfzeilensuche keine Abfrage an den Datei-Endpunkt. Statische Navigationsvorschläge können trotzdem erscheinen. Das kompakte Menü zeigt höchstens fünf Dateieinträge und drei Ordnereinträge. Nutzen Sie die vollständige Ergebnisseite, wenn dadurch mögliche Treffer fehlen.

## Erwartetes Ergebnis

Die Suche nach einem Namensteil liefert eine kleine, relevante Auswahl. Ordner und Metadaten bestätigen, dass Sie die gewünschte Datei gefunden haben. Der Namensteil allein reicht dafür nicht aus.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Suche nach Dateityp filtern](/files/search-file-type)
