---
{
  "articleId": "hc-trash-file",
  "locale": "de",
  "revision": 1,
  "title": "Datei in die Ansicht Gelöscht verschieben",
  "summary": "Verschieben Sie eine Datei mit oder ohne Live Photo-Begleitvideo in die Ansicht Gelöscht. Prüfen Sie das wiederherstellbare Löschen und seine Auswirkung auf den Speicher.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "Datei in den Papierkorb verschieben",
    "Papierkorb und Wiederherstellung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
Beim wiederherstellbaren Löschen verschwindet die aktive Datei aus dem normalen Ordner und erscheint unter **Gelöscht**. Bis zur endgültigen Löschung belegen ihre Bytes weiter Workspace-Speicher.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Helle und dunkle Löschübersicht: Datei wählen, Namen und optionales Live Photo-Video prüfen, bestätigen und Gelöscht öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt das erste wiederherstellbare Löschen, nicht die spätere endgültige Löschung. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie unter **Dateien** die genaue aktive Datei. Prüfen Sie Namen, Ordner und Details. Ihre Rolle benötigt `delete_any_file` oder bei eigenen Uploads `delete_own_files`.
2. Öffnen Sie das Zeilen- oder Vorschaumenü und wählen Sie **Löschen**. Eine gesperrte Datei, ein noch zu entsperrender übergeordneter Ordner oder eine gesperrte WordPress-Sicherung verhindert das Löschen.
3. Prüfen Sie unter **datei löschen?** den Dateinamen. dosya erklärt, dass das Element in den Papierkorb kommt und bis zum endgültigen Löschen Speicher belegt.
4. Entscheiden Sie bei einem Live Photo-Standbild, ob **Auch löschen [Videoname]** ausgewählt bleibt. Das Begleitvideo ist eine eigene Cloud-Datei, auch wenn die Mediathek beide zusammen zeigt.
5. Wählen Sie einmal **Löschen** und warten Sie auf **Gelöscht — [Name] wurde gelöscht.** Während der Anfrage ist die Bestätigung deaktiviert, damit ein zweiter Klick nicht die gerade gelöschte Datei endgültig entfernt.
6. Öffnen Sie **Gelöscht** und suchen Sie die Zeile. Im ursprünglichen Ordner soll sie fehlen. Wiederherstellen und Endgültig löschen sind jetzt die Aktionen für diesen Löschzustand.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Gelöscht mit Hinweis auf weiter belegten Speicher und drei gelöschten Einträgen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Nach normalem Löschen stellen Sie die Datei in der Ansicht Gelöscht wieder her. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn Löschen nicht funktioniert.** Die API kann `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` oder `You don't have permission to delete this file` melden. Beheben Sie diese Einschränkung, statt erneut zu bestätigen.

## Erwartetes Ergebnis

Die gewählte Datei fehlt im aktiven Ordner, erscheint unter Gelöscht und bleibt wiederherstellbar. Die Speichernutzung sinkt noch nicht, weil die Bytes im Papierkorb erhalten bleiben.

## Weitere Anleitungen

- [Datei aus Gelöscht wiederherstellen](/files/restore-deleted)
- [Endgültige Löschung ohne Rückweg verstehen](/files/permanently-delete-files)
