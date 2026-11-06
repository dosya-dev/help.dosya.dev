---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "de",
  "revision": 1,
  "title": "Dateipfad mit der Pfadnavigation prüfen",
  "summary": "Navigieren Sie aus tiefen Ordnern zum Stammordner zurück. Behalten Sie den aktuellen Filter bei und prüfen Sie fehlende oder gesperrte Pfade.",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts und apps/web/src/pages/files.test.tsx geprüft. Die Navigation im Produktivbetrieb wurde nicht getestet.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Datei Pfadnavigation",
    "Dateidetails und Kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
Die Pfadnavigation zeigt die übergeordneten Ordner der aktuellen Dateien-Ansicht. Jedes Pfadsegment dient der Navigation. Das Haussymbol führt zum Workspace-Stammordner zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="Vier Schritte im hellen und dunklen Design: Dateien öffnen, jeder Pfadebene folgen, den vollständigen übergeordneten Pfad prüfen und die Ansicht neu laden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung im hellen und dunklen Design zeigt, wie die Pfadnavigation die aktuelle Ordnerhierarchie abbildet. <a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wo die Pfadnavigation erscheint.** Die normale Ordneransicht zeigt das Haussymbol und die übergeordneten Ordner aus `listing.breadcrumbs`. Mediatheken wie Fotos, Videos und Dokumente zeigen stattdessen ihren Titel und umfassen alle Ordner.

## Schritte

1. Öffnen Sie **Dateien** im gewünschten Workspace. Wechseln Sie in den tiefsten benötigten Ordner.
2. Lesen Sie die Pfadnavigation von links nach rechts. Lange Namen können abgeschnitten sein. Die Schaltflächen haben keinen Tooltip. Öffnen Sie bei ähnlich aussehenden Ebenen ein Segment und prüfen Sie den Titel der Dateiansicht und den Ordnerinhalt.
3. Wählen Sie einen übergeordneten Pfadabschnitt, um direkt dorthin zu wechseln. dosya hebt die Zeilenauswahl auf und aktualisiert Ordner und Seite in der URL.
4. Wählen Sie das Haussymbol, um zum Stammordner zurückzukehren. Der aktuelle Filter bleibt bei der Ordnernavigation aktiv. Ein scheinbar leerer übergeordneter Ordner kann daher noch gefiltert sein.
5. Prüfen Sie anhand des Titels der Dateiansicht und der sichtbaren Inhalte, ob das gewählte Pfadsegment nun der aktuelle Ordner ist.

**Zugriff und Sperren.** Der Server liefert die Pfadnavigation nur für Pfade, die das angemeldete Mitglied sehen darf. Eine Ordnerbeschränkung kann höhere Ebenen ausschließen. Vollständig gesperrte Ordner müssen gegebenenfalls normal entsperrt werden, bevor die Liste geladen wird. Bei ausgeblendeten oder gelöschten Ordnern kann auch eine gespeicherte URL nicht mehr auflösbar sein.

**Wenn der Pfad falsch wirkt.** Leeren Sie den aktiven Dateifilter, kehren Sie zum Stammordner zurück und folgen Sie erneut den bekannten Ordnernamen. Verschieben ändert die Ordnerreferenz einer Datei. Ein notierter Pfad kann daher veraltet sein, obwohl die Datei anderswo noch vorhanden ist. Die Pfadnavigation zeigt den Speicherpfad, keinen Verschiebungsverlauf.

**Was die Navigation ändert.** Ein Pfadsegment öffnet eine andere Liste und setzt die Zeilenauswahl zurück. Es verschiebt, kopiert oder löscht keine Elemente und benennt sie nicht um und ändert den Workspace-Speicher nicht.

## Erwartetes Ergebnis

Die Dateien-Seite zeigt den gewählten übergeordneten Ordner oder den Stammordner. Die URL entspricht diesem Ordner und die Pfadnavigation der sichtbaren Hierarchie. Dateidaten ändern sich bei der Navigation nicht.

## Weitere Anleitungen

- [Datei über ihren Ordnerpfad öffnen](/files/preview-files)
- [Ordner am gefundenen Pfad verwalten](/files/organize-files)
