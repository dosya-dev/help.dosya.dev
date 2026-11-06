---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "de",
  "revision": 1,
  "title": "Ordner und Dateitypfilter kombinieren",
  "summary": "Kombinieren Sie Pfadnavigation, Dateitypfilter in der Seitenleiste und lokale Suche. Beachten Sie: Die Mediatheken Bilder, Videos und Dokumente durchsuchen alle Ordner des Workspaces.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts und apps/web/src/lib/files-request.ts lokal im Quellcode geprüft. Das Verhalten im Produktivbetrieb wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung. Die begrenzte Suchfeldkorrektur vom 2026-10-22 wurde anhand von apps/web/src/pages/files.tsx und apps/web/src/components/library/library-view.tsx geprüft: Mediatheken verwenden Suchplatzhalter, die zum jeweiligen Dateityp passen. Die normale Ordneransicht verwendet Dateien suchen …. Schritt 4 nennt nun das Suchfeld der aktuellen Ansicht, ohne für alle Ansichten denselben Platzhalter zu behaupten. Datum und Geltungsumfang der Gesamtprüfung und der Aufnahmen bleiben unverändert. Es wurde keine Suche im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "In Ordnern nach Dateityp suchen",
    "Dateisuche im Detail",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
Ordner- und Typbeschränkungen gelten auf der Web-Seite **Dateien**, nicht auf der globalen Suchergebnisseite. Die URL der Seite **Dateien** enthält Ordner, Filter, Suchtext und Seite als ausdrücklichen Ansichtsstatus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Ordner und Dateityp kombinieren: Öffnen Sie den Zielpfad, beachten Sie Workspace-weite Mediatheken, prüfen Sie Pfadnavigation oder den Hinweis alle Ordner und öffnen Sie nur Treffer im passenden Bereich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordner und Dateityp kombinieren: Öffnen Sie den Zielpfad, beachten Sie Workspace-weite Mediatheken, prüfen Sie Pfadnavigation oder den Hinweis **alle Ordner** und öffnen Sie nur Treffer im passenden Bereich. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein normaler serverseitiger Filter bleibt beim Navigieren zwischen Ordnern bestehen. Die Mediatheken **Bilder**, **Videos** und **Dokumente** umfassen bewusst alle Ordner. Ihre Kopfzeile zeigt **alle Ordner**. Der vorherige Ordnerparameter bleibt nur erhalten, damit Sie nach dem Verlassen der Mediathek dorthin zurückkehren können.

## Schritte

1. Öffnen Sie **Dateien** und wechseln Sie über die Pfadnavigation in den gewünschten Suchordner.
2. Wählen Sie den Dateityp in der Seitenleiste. Lesen Sie die Hauptüberschrift, bevor Sie davon ausgehen, dass der Ordner die Suche weiter eingrenzt.
3. Akzeptieren Sie bei **Bilder**, **Videos** oder **Dokumente** den ausdrücklich angegebenen Bereich **alle Ordner**. Oder wählen Sie **Alle**, um eine normale Ordnerliste anzuzeigen.
4. Geben Sie den Namensteil in das Suchfeld der aktuellen Ansicht ein. Warten Sie 300 ms, bis die URL aktualisiert wird.
5. Prüfen Sie die Pfadnavigation oder den Mediathekenhinweis **alle Ordner** zusammen mit der aktiven Zeile in der Seitenleiste.
6. Öffnen Sie einen Treffer erst, wenn der angezeigte Bereich und Dateityp zu Ihrer Aufgabe passen.

Beim Öffnen oder Verlassen von **Gelöscht** wird der aktive Ordner zurückgesetzt, weil Ordner im Papierkorb anders behandelt werden. Eine Gruppe setzt Ordner und Filter zurück, da Gruppen flache Sammlungen sind. Änderungen am Suchtext oder an der Navigation setzen die Seitenzahl zurück.

## Erwartetes Ergebnis

Die Ergebnisliste entspricht dem Bereich, den die Seite **Dateien** anzeigt. Normale Ordnerlisten folgen dem Pfad in der Pfadnavigation. Eine Mediathek weist darauf hin, dass alle Ordner durchsucht werden.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Suche nach Dateityp filtern](/files/search-file-type)
