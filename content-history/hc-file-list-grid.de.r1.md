---
{
  "articleId": "hc-file-list-grid",
  "locale": "de",
  "revision": 1,
  "title": "Zwischen Raster- und Listenansicht wechseln",
  "summary": "Wechseln Sie die Dateien-Ansicht zwischen Raster und Liste. Beachten Sie Unterschiede bei Live Photos und Spalten. Prüfen Sie, dass Ordner, Filter, Auswahl und Daten gleich bleiben.",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx und apps/web/src/pages/files.test.tsx geprüft. Der Browserspeicher im Produktivbetrieb wurde nicht verändert.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Dateien Liste Raster",
    "Suche, Sortierung und Ansichten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
Raster und Liste ändern nur die Darstellung der aktuellen Dateiliste. Die Wahl wird in diesem Browser unter `dosya_files_view` gespeichert. Sie ändert weder den Workspace noch die Einstellung eines anderen Geräts.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Vier Schritte im hellen und dunklen Design: Dateien öffnen, Ansicht wechseln, Namen und Aktionen vergleichen und prüfen, dass sich nur die Darstellung ändert." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung im hellen und dunklen Design zeigt den Ansichtswechsel und die Prüfung, dass dieselben Dateien enthalten sind. <a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Unterschiede der Ansichten.** Im Raster erscheinen **Ordner** und **Dateien** getrennt als Karten. Live-Photo-Standbild und Partnervideo werden zusammengefasst. Die Liste zeigt eine Tabelle und kann das Partnervideo als eigene Zeile anzeigen. Standardspalten sind **Name**, **Größe**, **Erstellt** und **Herkunft**. Die Spaltenauswahl ergänzt weitere Metadaten. **Name** bleibt immer erforderlich.

## Schritte

1. Öffnen Sie **Dateien** im gewünschten Workspace und Ordner mit den gewünschten Filtern. Notieren Sie einige Dateinamen und die Ergebniszahl.
2. Wählen Sie Raster oder Liste mit den beiden Ansichtssymbolen in der Symbolleiste. In der normalen Ordneransicht haben sie derzeit weder Textbeschriftung noch Tooltip. Erkennen Sie sie am Kartenraster und am Zeilensymbol.
3. Öffnen Sie in der Liste bei Bedarf die Spaltenauswahl für weitere Metadaten. Sortierung und Seitennavigation gelten weiter für dieselbe aktuelle Suche.
4. Wechseln Sie zurück. Prüfen Sie, dass Ordner, Filter, gewählte Elemente, Sortierung und API-Ergebnis gleich bleiben. Ein Live Photo kann wegen der Paardarstellung als eine Rasterkarte, aber als mehrere Listenzeilen erscheinen.
5. Laden Sie die Seite neu. Im selben Browserprofil sollte die zuletzt gewählte Ansicht wieder erscheinen.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Dateisuchergebnisse als Tabelle mit Auswahlkästchen, Dateiname, Größe, Erstellungsdatum, Herkunft, Ansichtsschaltern und Spaltenauswahl." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Der Referenz-Screenshot zeigt die dichtere Listenansicht und die Bedienelemente zum Vergleich von Dateimetadaten. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was die Einstellung zurücksetzt.** Gelöschte Websitedaten, ein privates Fenster oder ein anderer Browser bzw. ein anderes Profil entfernen oder isolieren die lokale Einstellung. Der Workspace synchronisiert diese Wahl nicht zwischen Personen.

**Wenn die Dateimengen verschieden wirken.** Leeren Sie Suche und Filter. Vergleichen Sie die aktuelle Ordner-URL und beachten Sie Live-Photo-Paare, bevor Sie fehlende Daten melden. Ein Ansichtswechsel lädt nichts hoch, kopiert, verschiebt oder löscht nichts und benennt nichts um. Ein wirklich fehlendes Element sollte nach erneutem Laden desselben Ordners in beiden Ansichten fehlen.

## Erwartetes Ergebnis

Die gewählte Darstellung bleibt lokal gespeichert. Aktuelle Ordnersuche und gespeicherte Dateien bleiben gleich. Das Raster betont visuelle Karten. Die Liste bietet dichtere Zeilen mit wählbaren Metadatenspalten.

## Weitere Anleitungen

- [In der aktiven Dateien-Ansicht suchen](/files/search-files)
- [Elemente nach Wahl der Darstellung organisieren](/files/organize-files)
