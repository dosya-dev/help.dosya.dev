---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "de",
  "revision": 1,
  "title": "Dateien mit gleichem Namen unterscheiden",
  "summary": "Unterscheiden Sie gleichnamige Treffer anhand von Workspace, Ordner, Größe, hochladender Person, Datum und Version, bevor Sie die gewünschte Datei ändern.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx und apps/api/src/lib/listing/file-search-core.ts lokal im Quellcode geprüft. Das Verhalten im Produktivbetrieb wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "gleichnamige Dateien finden",
    "Dateisuche im Detail",
    "dosya Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosya erlaubt denselben Dateinamen in verschiedenen Ordnern. Suchergebnisse zeigen keinen vollständigen Pfad. Prüfen Sie daher zuerst die Metadaten der Treffer. Öffnen Sie anschließend den Zielordner oder die Details in der Vorschau.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Gleichnamige Dateien finden: Suchen Sie im gewünschten Workspace nach dem vollständigen Namen, prüfen Sie mögliche Ordner und Versionsangaben und bearbeiten Sie erst danach die bestätigte Datei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gleichnamige Dateien finden: Suchen Sie im gewünschten Workspace nach dem vollständigen Namen, prüfen Sie mögliche Ordner und Versionsangaben und bearbeiten Sie erst danach die bestätigte Datei. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die vollständige Ergebnisseite zeigt Dateigröße, die Person, die die Datei hochgeladen hat, und den Erstellungszeitpunkt. Ein Dateitreffer öffnet den Ordner, in dem die Datei liegt. Die kompakte Kopfzeilensuche zeigt Größe und hochladende Person, aber höchstens fünf Dateieinträge. Nutzen Sie bei weiteren möglichen Treffern die vollständige Ergebnisseite.

## Schritte

1. Prüfen Sie vor der Suche nach gleichnamigen Dateien, welcher Workspace aktiv ist. Geben Sie den vollständigen Dateinamen mit Endung ein.
2. Vergleichen Sie auf der Ergebnisseite bei allen gleichnamigen Dateieinträgen die Größe, die hochladende Person und den Erstellungszeitpunkt.
3. Öffnen Sie einen Treffer, um in den zugehörigen Ordner zu wechseln. Lesen Sie dort die **Pfadnavigation**.
4. Öffnen Sie die Dateivorschau. Prüfen Sie, soweit verfügbar, aktuelle Version, Größe, Speicherregion, hochladende Person und Zeitstempel.
5. Prüfen Sie auch die übrigen möglichen Treffer, bis Ordner- und Versionsangaben zur gewünschten Datei passen.
6. Nutzen Sie **Umbenennen**, **Verschieben**, **Teilen**, **Wiederherstellen** oder **Löschen** erst, wenn Vorschau und Pfadnavigation die richtige Datei bestätigen.

Die Namenssuche findet auch Teilzeichenfolgen. Scheinbar exakte Treffer können daher ähnliche Namen enthalten. Nicht jede Suchansicht zeigt eine feste Angabe zum Inhaber oder den vollständigen Pfad. Datei-IDs werden normalerweise nicht in der Liste angezeigt. Entscheidend sind der Zielordner und die Details in der Vorschau.

## Erwartetes Ergebnis

Bestätigen Sie die Datei anhand des Workspace, des Ordners, der Metadaten und der Version. Ein mehrfach vorkommender Name reicht allein nicht aus. Andere Dateien mit demselben Namen bleiben unverändert.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Suche nach Dateityp filtern](/files/search-file-type)
