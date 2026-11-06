---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "de",
  "revision": 1,
  "title": "Ausgewählte Testelemente endgültig löschen",
  "summary": "Löschen Sie ausgewählte Stammelemente aus dem Papierkorb endgültig. Beachten Sie Fortschritt und Abbruch bei Ordnern sowie Teilergebnisse. Eine Wiederherstellung ist nicht möglich.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Auswahl endgültig löschen",
    "Aufbewahrung und Bereinigung gelöschter Elemente",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Endgültig löschen** entfernt gewählte gelöschte Stammelemente und deren gespeicherte Bytes. Das lässt sich nicht rückgängig machen. Ein großer Ordner kann mehrere begrenzte Anfragen zum Leeren benötigen, bevor seine Zeile verschwindet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Helle und dunkle Übersicht: gelöschte Stammelemente wählen, Warnung vor endgültiger Löschung lesen, Fortschritt verfolgen und vollständige oder teilweise Ergebnisse prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht betont die Bestätigung der unumkehrbaren Löschung und die mögliche teilweise Ordnerleerung. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien** und **Gelöscht**. Prüfen Sie, ob jede ausgewählte Zeile ein gelöschtes Element auf oberster Ebene ist. Mit einem Ordner gelöschte Unterelemente werden über diesen übergeordneten Ordner verarbeitet.
2. Wählen Sie entbehrliche Dateien und Ordner aus. Vergleichen Sie die getrennten Datei- und Ordnerzahlen in der Bestätigung. Beachten Sie auch die Anzahl von Live Photo-Begleitdateien.
3. Wählen Sie **Endgültig löschen**. Lesen Sie **Nicht rückgängig zu machen.** Bei einem ausgewählten Ordner wird auch dessen ganzer verbliebener Inhalt endgültig entfernt.
4. Bestätigen Sie **Endgültig löschen** einmal. Einzelne Dateien werden mit begrenzter Parallelität endgültig entfernt. Bei Ordnern kann **Bisher entfernte Dateien: N …** erscheinen, während weitere Serverdurchgänge laufen.
5. Stoppen Sie eine lange Mehrfachlöschung über die Abbruchaktion im Fortschrittsdialog. Bereits laufende Anfragen können noch abgeschlossen werden. Ein teilweise geleerter Ordner bleibt unter Gelöscht.
6. Lesen Sie vor einer weiteren Auswahl die Ergebnismeldung. Sie unterscheidet erfolgreich gelöschte Elemente und Elemente mit Fehlern, noch nicht vollständig geleerte Ordner sowie Dateien, die bereits vor Fehler oder Abbruch entfernt wurden.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Ansicht Deleted mit altem Kampagnenordner, Archiv-ZIP und Renderer-PNG unter dem Speicherhinweis." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gelöschte Elemente bleiben bis zum Abschluss ihrer endgültigen Entfernung sichtbar und belegen Speicher. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Häufige Ablehnungen.** Gesperrte Dateien oder Unterelemente, verborgene Bereiche, fehlende Löschberechtigung, ein mit einem anderen Ordner gelöschter Ordner oder ein auf diesen Ordner beschränktes Mitglied können die Entfernung verhindern. Ändern Sie im letzten Fall vor dem nächsten Versuch dessen Ordnerzugriff.

## Erwartetes Ergebnis

Endgültig gelöschte Dateien und vollständig geleerte Stammordner verschwinden aus Gelöscht und lassen sich nicht wiederherstellen. Abgebrochene, unfertige oder abgelehnte Stammelemente bleiben mit ihrem restlichen Inhalt sichtbar, damit ihr genaues Ergebnis geprüft werden kann.

## Weitere Anleitungen

- [Einträge unter Gelöscht prüfen](/files/review-deleted-items)
- [Stattdessen gelöschtes Element wiederherstellen](/files/restore-deleted)
