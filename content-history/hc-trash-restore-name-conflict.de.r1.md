---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "de",
  "revision": 1,
  "title": "Namenskonflikt beim Wiederherstellen lösen",
  "summary": "Lösen Sie Namenskonflikte bei der Dateiwiederherstellung. Verstehen Sie die automatische Nummerierung von Stammordnern und prüfen Sie das Ziel, ohne einen anderen Datensatz zu überschreiben.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: Dateivorprüfung und Behandlung von Verletzungen der Eindeutigkeitsbedingung in apps/api/src/pages/api/files/[id]/index.ts, transaktionale Ablehnung des Unterbaums und Stammbenennung in apps/api/src/pages/api/folders/[id]/index.ts sowie Tests zu Namenskonflikten geprüft. Veraltete Aussage über gleichnamiges Nebeneinander korrigiert. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Produktionsaktion. Begrenzte Quellprüfung am 2026-10-23: freie Ordnerstammnamen in apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts und folder-trash.unit.test.ts geprüft. Zusatzsuche beginnt bei (2), nicht (1). Beide Beispiele korrigiert. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Produktionsaktion.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Namenskonflikt beim Wiederherstellen",
    "Aufbewahrung und Bereinigung gelöschter Elemente",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
Die Wiederherstellung hängt vom Elementtyp ab. Bei einer aktiven gleichnamigen Datei am Ziel wird die Dateiwiederherstellung mit `409 name_conflict` abgelehnt. Sie ersetzt keine Datei stillschweigend und benennt keine um. Ein Stammordner erhält einen freien Namen wie `Photos (2)`. Ein Dateikonflikt im Unterbaum kann trotzdem die ganze Wiederherstellung verhindern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Helle und dunkle Übersicht: gelöschte Datei oder Ordner erkennen, Ziel prüfen, wiederherstellen und den resultierenden Namen lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht unterscheidet automatische Ordnerumbenennung vom Vorgang für einzelne Dateien. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Gelöscht**, ob es um eine Datei oder einen Ordner geht. Vergleichen Sie bei mehrfach vorkommenden Namen Zeitstempel und Details, bevor Sie handeln.
2. Prüfen Sie das ursprüngliche Ziel, soweit bekannt. Liegt dort bereits ein Ordner mit dem gewünschten Namen, erhält der wiederhergestellte Ordner den nächsten freien nummerierten Namen.
3. Wählen Sie **Wiederherstellen** für die einzelne Zeile. Ihre Rolle benötigt die passende Löschberechtigung für eigene oder fremde Elemente, da der Wiederherstellungsendpunkt dieselben Berechtigungen verwendet.
4. Lesen Sie bei einem Ordner den zurückgegebenen Namen in der Meldung. dosya verwendet diesen vom Server gewählten endgültigen Namen statt des alten Namens der Papierkorbzeile.
5. Meldet die Dateiwiederherstellung einen vorhandenen Namen, lassen Sie die Datei im Papierkorb und prüfen Sie den aktiven Datensatz am Ziel. Benennen Sie die aktive gleichnamige Datei erst nach Prüfung ihrer Identität um oder verschieben Sie sie. Versuchen Sie dann die Wiederherstellung erneut. Auch bei der Ordnerwiederherstellung kann ein Dateinamenskonflikt im Unterbaum gemeldet werden. Bei dieser Ablehnung bleibt der Unterbaum im Papierkorb.
6. Benennen oder verschieben Sie ein wiederhergestelltes Element erst, wenn klar ist, welcher Datensatz welcher ist. Dateinamen dürfen bis zu 255 Zeichen lang sein, Ordnernamen bis zu 100 Zeichen. Ordnernamen dürfen nur ein Pfadsegment enthalten.

**Weitere Wiederherstellungshindernisse.** Ist der übergeordnete Ordner noch gelöscht, wird die Dateiwiederherstellung mit `This file's folder is in the trash - restore the folder first` abgelehnt. Wurde ein Ordner mit einem anderen Ordner gelöscht, muss er über dessen gelöschten Stamm wiederhergestellt werden.

## Erwartetes Ergebnis

Ein Stammordner kann unter einem freien Namen wie `Name (2)` zurückkehren. Eine aktive gleichnamige Datei wird gemeldet, statt doppelte Namen zu erzeugen oder Bytes zu überschreiben. Klären Sie vor dem erneuten Versuch den richtigen aktiven Datensatz und prüfen Sie das endgültige Wiederherstellungsziel.

## Weitere Anleitungen

- [Gelöscht vor der Wiederherstellung prüfen](/files/review-deleted-items)
- [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted)
