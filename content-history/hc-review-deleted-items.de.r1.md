---
{
  "articleId": "hc-review-deleted-items",
  "locale": "de",
  "revision": 1,
  "title": "Gelöschte Elemente vor der Bereinigung prüfen",
  "summary": "Prüfen Sie Namen, Löschzeiten, Ordner, Berechtigungen und belegten Speicher unter Gelöscht, bevor Sie wiederherstellen oder endgültig entfernen.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 anhand von apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/web/src/lib/folder-purge.ts geprüft. Geprüft: Sichtbarkeit von Gelöscht, Dateiseiten mit Standard 100 und Maximum 500, separat geladene gelöschte Ordner, Löschdatum, Navigation im gelöschten Stamm, Kontextaktionen, Wiederherstellungs-/Entfernungsberechtigungen und Ergebnisse, Speicherhinweis, genaue Bestätigungen und begrenzte Ordnerleerung. Nur lokale Quell-/Oberflächenprüfung. Produktionspapierkorb nicht verändert.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "Gelöschte Elemente prüfen",
    "Papierkorb und Wiederherstellung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Prüfen Sie unter **Gelöscht**, ob Sie Elemente wiederherstellen oder endgültig entfernen möchten. Die Bytes im Papierkorb zählen weiter zum Workspace-Speicher. Endgültig entfernte Dateien oder Ordner lassen sich nicht wiederherstellen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Übersicht für gelöschte Elemente: Workspace wählen, Löschzeit prüfen, gelöschte Ordner durchsuchen und zwischen Wiederherstellen und endgültigem Löschen entscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den richtigen Workspace und den gelöschten Stammordner. Zeigen Sie bei Bedarf genaue Löschzeiten an und unterscheiden Sie Wiederherstellung von endgültiger Entfernung ohne Rückweg. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie den Workspace und öffnen Sie **Dateien** sowie **Gelöscht** in der Seitenleiste. Der Eintrag erscheint nur für eine Rolle mit **Eigene Dateien löschen** oder **Beliebige Datei löschen**, da dieselben Berechtigungen Wiederherstellen und endgültiges Entfernen regeln.
2. Nutzen Sie bei Zeitfragen die Listenansicht. Unter Gelöscht ersetzt die Pflichtspalte **Gelöscht** die normale Spalte **Geändert** und zeigt `deleted_at`. Aktivieren Sie unter **Spalten** die Option **Exakte Datumsangaben** für das vollständige lokale Datum und die Uhrzeit statt relativer Angaben.
3. Grenzen Sie die aktuelle Papierkorbliste mit **Dateien suchen …** und Sortierung **Neueste** oder **Älteste** ein. Nur für Dateizeilen gilt eine Seitengröße von standardmäßig 100 und höchstens 500 Einträgen. Gelöschte Ordner werden separat geladen und nicht entsprechend dieser Dateiseitengröße auf Seiten verteilt. Prüfen Sie spätere Dateiseiten, bevor Sie ein Element für fehlend halten.
4. Öffnen Sie einen gelöschten Ordner, um Unterelemente zu prüfen. Jede Ordnerzeile bietet **Öffnen** und **Info**. Nur ein gelöschter Stammordner auf oberster Ebene bietet bei passender Rollenberechtigung auch **Wiederherstellen** und **Endgültig löschen**. Mit ihm gelöschte Unterelemente müssen über diesen Stamm verarbeitet werden.
5. Prüfen Sie per Rechtsklick das berechtigungsabhängige Dateimenü. Dürfen Sie wiederherstellen oder endgültig entfernen, erscheinen nur **Wiederherstellen** und **Endgültig löschen**. Sonst erscheint nur **Info**. Gelöschte Dateizeilen öffnen weder normale Vorschau noch Detailbereich. Sie bieten nie Umbenennen, Verschieben, Freigeben, Herunterladen, Sperren oder Ausblenden.
6. Wählen Sie zum Zurückholen **Wiederherstellen**. Ist der Dateiordner noch im Papierkorb, meldet die API `This file's folder is in the trash - restore the folder first`. Ein Ordner kehrt in seinen früheren aktiven übergeordneten Ordner zurück. Fehlt dieser ebenfalls, weist die Webmeldung auf die Wiederherstellung im Workspace-Stamm hin.
7. Wählen Sie zur Bereinigung nur geprüfte Zeilen und **Endgültig löschen**. Lesen Sie **Nicht rückgängig zu machen.** Ein gewählter Ordner umfasst alle darunterliegenden Dateien und Unterordner.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Deleted mit gelöschten Dateien und Ordnern zur Datumsprüfung, Wiederherstellung oder endgültigen Löschung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gelöscht beschränkt Dateiaktionen je nach Berechtigung auf Prüfung, Wiederherstellung oder endgültige Entfernung. Ordner bleiben durchsuchbar. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Mit **Eigene Dateien löschen** können Mitglieder die genannten Aktionen nur für eigene Uploads und selbst erstellte Ordner ausführen. **Beliebige Datei löschen** gilt für Elemente anderer Mitglieder. Für ausgeblendete Inhalte gelten weiter deren Sichtbarkeitsregeln. Bei Ordnerbeschränkung können Mitglieder Gelöscht gar nicht öffnen. Sie erhalten `Trash is not available to a folder-confined member`. `You don't have permission to restore this file` oder die entsprechende Ordnermeldung weist auf eine unpassende Rolle oder Zuordnung zum erstellenden Mitglied hin.

Endgültige Dateilöschung entfernt gespeicherte Objekte und Metadaten und gibt die berechneten Bytes frei. Große Ordner werden durch begrenzte wiederholte Anfragen geleert. Der Dialog zählt entfernte Dateien. Abbrechen startet keine neuen Anfragen mehr, nachdem laufende beendet sind. Ein teilweise geleerter Ordner bleibt im Papierkorb und kann einen weiteren Durchgang benötigen. Ein abgeschlossener Fortschrittsschritt beweist nicht, dass der ganze Baum entfernt ist.

Der Hinweis lautet: **Elemente im Papierkorb belegen weiterhin Speicher. Löschen Sie sie endgültig, um Speicher freizugeben.** Wiederherstellung benötigt kein zusätzliches Kontingent, weil die Bytes durchgehend gezählt wurden. Wiederhergestellte Dateien behalten Ausblendung und Sperrzustand. Beim ursprünglichen wiederherstellbaren Löschen widerrufene Freigabelinks werden nicht neu erstellt.

Ist der Papierkorb leer, erscheint **Der Papierkorb ist leer.** Prüfen Sie bei fehlender erwarteter Zeile Workspace, Löschberechtigung für eigene oder fremde Elemente, Ordnerumfang, Sichtbarkeit ausgeblendeter Inhalte, Suchtext, Seitennummer und eine mögliche endgültige Entfernung durch die Aufbewahrungsbereinigung.

## Erwartetes Ergebnis

Vor der Bereinigung können Sie jeden Kandidaten nach Name, Löschzeit, Papierkorbordner und zulässiger Aktion zuordnen. Wiederhergestellte Datensätze kehren an ein aktives Ziel zurück. Endgültig gelöschte Datensätze und Bytes werden ohne Rückweg entfernt.

## Weitere Anleitungen

- [Gelöschte Elemente wiederherstellen](/files/restore-deleted)
- [Dateien endgültig löschen](/files/permanently-delete-files)
