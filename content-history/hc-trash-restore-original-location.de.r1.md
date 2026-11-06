---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "de",
  "revision": 1,
  "title": "Element am ursprünglichen Ziel wiederherstellen",
  "summary": "Stellen Sie Dateien und Ordner im gespeicherten übergeordneten Ordner wieder her. Verstehen Sie die Ausweichregel in den Workspace-Stamm und den Fall, dass der Ordner der Datei noch gelöscht ist.",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Ursprüngliches Wiederherstellungsziel",
    "Aufbewahrung und Bereinigung gelöschter Elemente",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
Das Wiederherstellen aktiviert ein Element normalerweise in seinem gespeicherten übergeordneten Ordner. Ist dieser nicht mehr aktiv vorhanden, können Ordner in den Workspace-Stamm zurückkehren. Für einzelne Dateien gilt diese Ausweichregel nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="Helle und dunkle Übersicht: gelöschtes Element wählen, wiederherstellen, Hinweis zum Workspace-Stamm lesen und das aktive Ziel prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt die unterschiedlichen Zielregeln für Dateien und Ordner. <a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Gelöscht** und suchen Sie den richtigen gelöschten Stammordner beziehungsweise die einzeln gelöschte Datei. Ein mit einem Ordner gelöschtes Unterelement wird über diesen übergeordneten Ordner wiederhergestellt, nicht als eigener Stamm.
2. Wählen Sie **Wiederherstellen** für eine Zeile oder markieren Sie mehrere Stammelemente und wählen Sie **Wiederherstellen** für die Auswahl.
3. Warten Sie bei einer Datei auf **Wiederhergestellt — „[name]“ wiederhergestellt.** Ist ihr übergeordneter Ordner noch gelöscht, stellen Sie ihn zuerst wieder her. Der Dateiendpunkt meldet 409, statt eine unsichtbare aktive Zeile anzulegen.
4. Lesen Sie bei einem Ordner das Ergebnis genau. Ist der ursprüngliche übergeordnete Ordner nicht aktiv, stellt dosya den Ordner unter **Oberste Ebene** wieder her und meldet ausdrücklich, dass der ursprüngliche Ordner ebenfalls im Papierkorb liegt.
5. Öffnen Sie das gemeldete Ziel. Ein Ordnernamenskonflikt kann zu einem freien nummerierten Namen führen. Verwenden Sie den Namen aus der Meldung.
6. Laden Sie eine veraltete Liste einmal neu. Prüfen Sie dann, ob sich das Element öffnen lässt und unter Gelöscht nicht mehr auf oberster Ebene erscheint.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Ansicht Deleted mit wiederherstellbaren Datei- und Ordnerzeilen unter dem Hinweis auf weiter belegten Speicher." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Wiederherstellung beginnt bei der Zeile unter Gelöscht. Das Ergebnis kann den Workspace-Stamm oder einen zur Konfliktlösung geänderten Ordnernamen nennen. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Speicher und Anfragen.** Das Wiederherstellen erhöht die Speicherbelegung nicht: Beim wiederherstellbaren Löschen blieben die Bytes belegt. Während der Anfrage ist Wiederherstellen für die Zeile deaktiviert. Das verhindert überlappende Versuche, die die Speicherzählung verfälschen könnten.

## Erwartetes Ergebnis

Soweit möglich kehrt das Element aktiv in seinen gespeicherten übergeordneten Ordner zurück. Fehlt dieser, erscheint ein Ordner mit ausdrücklichem Hinweis im Workspace-Stamm. Eine Datei wartet, bis ihr gelöschter übergeordneter Ordner wiederhergestellt ist.

## Weitere Anleitungen

- [Wiederherstellbare Einträge unter Gelöscht prüfen](/files/review-deleted-items)
- [Standardvorgang zum Wiederherstellen nutzen](/files/restore-deleted)
