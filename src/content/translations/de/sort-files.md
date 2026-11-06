---
{
  "articleId": "hc-sort-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien nach Name, Größe oder Datum sortieren",
  "summary": "Sortieren Sie Dateien mit sechs Vorgaben oder einer sichtbaren Tabellenspalte. Prüfen Sie die Richtung beim ersten Klick und die Reihenfolge, ohne gespeicherte Dateien zu ändern.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts und apps/web/src/lib/file-columns.tsx geprüft. Das Verhalten im Produktivbetrieb wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Dateien sortieren",
    "Suche, Sortierung und Ansichten",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
Sortieren ändert die Reihenfolge der aktiven normalen Dateien-Ansicht. Es benennt gespeicherte Elemente nicht um und verschiebt oder überschreibt sie nicht. Normale Ordner-, Papierkorb- und Gruppenansichten bieten sechs Vorgaben in der Symbolleiste. In Listen lassen sich alle sichtbaren unterstützten Spalten sortieren. Die Fotomediathek hat eigene Sortiereinstellungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Darstellung im hellen und dunklen Design: Dateien öffnen, Sortierfeld und Richtung wählen, erste und letzte Zeilen prüfen und Reihenfolge bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt die Sortierung einer aktiven Dateien-Ansicht über Symbolleiste oder Tabellenüberschriften. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Verfügbare Vorgaben.** Außerhalb der Fotomediathek bietet die Symbolleiste **Neueste**, **Älteste**, **Name A–Z**, **Name Z–A**, **Größte** und **Kleinste**. Standardmäßig stehen die zuletzt erstellten Elemente zuerst.

## Schritte

1. Öffnen Sie **Dateien** und den gewünschten normalen Ordner, den Papierkorb oder die Gruppe. Suchen Sie zuerst, wenn nur passende Treffer sortiert werden sollen.
2. Wählen Sie im Sortiermenü neben dem Suchfeld eine der sechs Vorgaben. Die Wahl gilt nur im aktuellen Seitenstatus. Neuladen oder Teilen der URL setzt die normale Ansicht auf **Neueste** zurück.
3. Wechseln Sie für andere Felder zur Liste. Öffnen Sie **Spalten** und aktivieren Sie die Spalte. Unterstützt werden unter anderem **Typ**, **Dateiendung**, **Version**, **Hochlader**, **Region**, **Herkunft**, **Freigaben** und **Kommentare**.
4. Klicken Sie einmal auf eine Spaltenüberschrift. Text wird zunächst aufsteigend sortiert. Größen, Datumswerte, Versionsnummern, Freigabe- und Kommentarzahlen werden zunächst absteigend sortiert.
5. Klicken Sie erneut auf dieselbe Überschrift, um die Richtung umzukehren. Der Pfeil daneben zeigt die Richtung. In der Symbolleiste erscheint eine abgeleitete Angabe wie **Hochlader ↑**.
6. Prüfen Sie die ersten und letzten Zeilen. Vergleichen Sie Ordner und Dateien jeweils in ihren Abschnitten, da Ordner stets über Dateien stehen.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Dateisuchergebnisse für roadmap: englisches Sortiermenü Newest und Spalte Created über einem einzelnen PDF-Treffer." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die gezeigte Dateien-Ansicht bietet eine Sortierauswahl in der Symbolleiste und eine sortierbare Spalte für den Erstellungszeitpunkt der aktuellen Treffer. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Besondere Datumsangaben.** Im Papierkorb heißt die normale Änderungsspalte **Gelöscht** und nutzt den Löschzeitpunkt. Fotomediatheken verwenden **Aufnahmedatum**: Aufnahmezeit, ersatzweise ursprüngliche Erstellungszeit, dann Upload-Zeit. Mediatheken haben eigene Sortiermöglichkeiten und einen eigenen Ladestatus. Die sechs normalen Vorgaben oben gelten dort nicht.

## Erwartetes Ergebnis

Der aktive Pfeil oder die Sortierangabe zeigt Feld und Richtung. Die Zeilen jedes Ordner- und Dateiabschnitts folgen dieser Reihenfolge. Das Sortieren allein ändert weder Dateimetadaten noch Bytes.

## Weitere Anleitungen

- [Dateiliste durch Suche eingrenzen](/files/search-files)
- [Dateien langfristig strukturieren](/files/organize-files)
