---
{
  "articleId": "hc-trash-identify-item",
  "locale": "de",
  "revision": 1,
  "title": "Das richtige gelöschte Element erkennen",
  "summary": "Vergleichen Sie Typ, Größe, Löschzeit, Hochlader, Herkunft und Ordnerzusammenhang eines gelöschten Elements, bevor Sie es wiederherstellen oder endgültig löschen.",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Gelöschtes Element erkennen",
    "Aufbewahrung und Bereinigung gelöschter Elemente",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
Gelöschte Elemente können gleiche Dateinamen haben. Prüfen Sie vor einer Aktion aktuelle Metadaten und den zugehörigen gelöschten Stammordner. Die Webliste zeigt kein eigenes Feld für den ursprünglichen Pfad jeder gelöschten Datei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Helle und dunkle Übersicht in vier Schritten: Deleted öffnen, nach Namen filtern, sichtbare Metadaten vergleichen und eine geprüfte Zeile wählen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifizieren Sie das Element anhand der Felder, die die aktuelle Tabelle Gelöscht tatsächlich zeigt. <a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter Dateien **Gelöscht**. Die aktive Sortierung bestimmt die Reihenfolge. Die stets eingeblendete Spalte **Gelöscht** zeigt `deleted_at` statt der normalen Änderungszeit.
2. Suchen Sie nach dem Dateinamen und wechseln Sie zur Listenansicht. Blenden Sie unter **Spalten** nach Bedarf **Größe**, **Typ**, **Dateiendung**, **Hochlader**, **Region**, **Herkunft**, **Version**, **Freigaben** oder **Kommentare** ein.
3. Vergleichen Sie zuerst den Zeitstempel unter **Gelöscht** und die Größe. Prüfen Sie bei einem Ordner die Dateianzahl. Seine Unterelemente gehören zu diesem gelöschten Stammordner.
4. Verwenden Sie Hochlader und Herkunft nur als ergänzende Hinweise. Herkunft beschreibt den Client beim Eingang der Datei. Der Wert nennt nicht den früheren Ordner und liefert keinen vollständigen Nachweis aller Zuständigkeiten.
5. Prüfen Sie bei einem Live Photo-Standbild, ob auch das Begleitvideo vorliegt. Das Wiederherstellen oder endgültige Löschen einer einzelnen Zeile kann sich anders auf die Zuordnung auswirken als die Aktion für beide.
6. Wählen Sie erst aus, wenn die Metadaten zum gesuchten Element passen. Lesen Sie **N ausgewählt** vor **Wiederherstellen** oder **Endgültig löschen** erneut.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tabelle Deleted mit Name, Size, Created, Deleted und Origin für einen Ordner, eine ZIP-Datei und eine PNG-Datei." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Löschzeit unter Gelöscht, Typsymbol, Größe und Herkunft helfen, ähnliche Papierkorbeinträge zu unterscheiden. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn Metadaten nicht ausreichen.** Stellen Sie die unklare Datei wieder her, sofern das sicher möglich ist. Prüfen Sie sie im aktiven Ordner und löschen Sie sie bei Bedarf erneut. Löschen Sie ein Element nicht allein wegen eines gleichen Dateinamens endgültig. Das lässt sich nicht rückgängig machen.

## Erwartetes Ergebnis

Typ, Größe, Löschzeit und weitere Metadaten einer geprüften Papierkorbzeile passen zum gewünschten Element. Dabei setzen Sie nicht voraus, dass die Tabelle Gelöscht den ursprünglichen Pfad zeigt.

## Weitere Anleitungen

- [Bereich Gelöscht prüfen](/files/review-deleted-items)
- [Geprüfte Inhalte sicher wiederherstellen](/files/restore-deleted)
