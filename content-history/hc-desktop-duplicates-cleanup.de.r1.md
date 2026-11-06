---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "de",
  "revision": 1,
  "title": "Duplikate in der Desktop-App bereinigen",
  "summary": "Wählen Sie geprüfte Duplikate, beachten Sie Berechtigungs- und Sperrfehler und verschieben Sie sie in Gruppen zu 500 Dateien in den Cloud-Papierkorb. Prüfen Sie die verbleibende Kopie.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Bereinigungsaktionen am 2026-10-14 anhand von `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` und API `files/batch-delete.ts` geprüft. Keine produktive Löschung. Gezielte Quellprüfung am 2026-10-23: apps/api/src/pages/api/files/batch-delete.ts weist vor Schreibzugriffen jede sichtbare aktive Datei mit gespeicherter eigener Sperre ab, unabhängig vom persönlichen Lesetoken. Die separate Vorfahrenprüfung berücksichtigt persönliche Ordnerfreigaben. Entfernen einer Dateisperre von vorübergehendem Vorschau-Entsperren unterschieden. Ursprüngliches Datum der Vollprüfung beibehalten; keine produktive Löschung.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Desktop-Duplikate bereinigen",
    "Desktop-Karte, Duplikate und Medien",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Nutzen Sie **Duplikate** erst, nachdem Sie die Pfade geprüft und eine Kopie zum Behalten gewählt haben. Löschen verschiebt gewählte Cloud-Dateien in den Papierkorb. Dort belegen sie bis zum endgültigen Entfernen weiter Speicher. Aktive Freigabelinks dieser Dateien werden widerrufen.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="Duplikate bereinigen: geprüfte Kopien wählen, Warnung bei Auswahl aller Kopien lesen und Dateien in den Cloud-Papierkorb verschieben." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie die Anzahl ausgewählter Dateien und die geschätzte freigebbare Menge. Behalten Sie die gewünschte Kopie und bestätigen Sie In Papierkorb legen. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Warten Sie, bis **N Dateien werden noch geprüft.** nicht mehr erscheint, oder rechnen Sie später mit weiteren Gruppen.
- Öffnen Sie jede Kopie, die Sie behalten möchten, über ihren Ordnerpfad und prüfen Sie, ob Mitwirkende wie erwartet darauf zugreifen können.
- **Löschen** erscheint nur bei `delete_any_file` oder `delete_own_files`. Die Berechtigung für eigene Dateien gilt serverseitig nur für Uploads dieses Mitglieds.
- Gesperrte Dateien, Dateien in gesperrten Ordnern und gesperrte WordPress-Sicherungen können eine gesamte Anfrage blockieren. Ein berechtigter Verwalter muss die direkt an der Datei gesetzte Sperre bewusst entfernen. Vorübergehendes Entsperren für die Vorschau erlaubt keine Löschung. Ein gültiges Passwort kann dagegen einen übergeordneten Ordner für Ihr Konto entsperren. Beheben Sie den jeweiligen Schutz oder wählen Sie die betroffenen Dateien vor dem nächsten Versuch ab.

## Schritte

1. Öffnen Sie **Duplikate** im gewünschten Workspace. Wählen Sie einzelne Kopien oder **Alle außer der neuesten wählen** und prüfen Sie alle Markierungen.
2. Lesen Sie die ausgewählten Bytes in der Zusammenfassung. Die Summe umfasst die volle Größe jeder gewählten Kopie und schätzt damit die aus dem aktiven Bestand entfernten Inhalte. Im Papierkorb belegen sie weiter Kontingent.
3. Wählen Sie **N löschen**. Der Dialog heißt **N Dateien in den Papierkorb verschieben?** und erklärt **Die Dateien werden in den Papierkorb verschoben und nicht sofort gelöscht.**
4. Sind alle Kopien einer oder mehrerer Gruppen ausgewählt, wählen Sie **Abbrechen** und behalten Sie eine Kopie, sofern Sie nicht bewusst den gesamten Inhalt entfernen möchten. Die App erlaubt die Auswahl aller Kopien, warnt aber immer vor dieser Folge.
5. Wählen Sie **In Papierkorb legen**. Die App sendet höchstens **500 Datei-IDs je Anfrage** und teilt größere Auswahlen in aufeinanderfolgende Dateipakete.
6. Warten Sie auf **Im Papierkorb** mit **N Dateien wurden in den Papierkorb verschoben.** Die Auswahl wird geleert und die Ansichten Duplikate und Dateien werden neu geladen.
7. Öffnen Sie die verbleibende Kopie am erwarteten Speicherort. Prüfen Sie Gelöschte Elemente zur Bestätigung oder Wiederherstellung. Das ist nur möglich, solange der Papierkorbeintrag besteht.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="dosya-Desktop-Workspace zum Prüfen der verbleibenden Kopie unter Files nach der Bereinigung." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie die verbleibende Datei unter Files. Nutzen Sie Deleted items, wenn eine Wiederherstellung nötig ist. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Erfolgreich autorisierte Kopien werden aus den aktiven Duplikatgruppen entfernt und erscheinen im Cloud-Papierkorb. Ihre aktiven Freigabelinks werden widerrufen. Die beibehaltene Kopie bleibt im geprüften Ordner. Die Speicherberechnung ändert sich erst beim späteren endgültigen Entfernen. Die freigebbare Menge in der Bestätigung bedeutet daher keine sofortige Kontingentfreigabe.

Bei mehr als 500 gewählten Dateien erfolgt die Bereinigung nicht als unteilbare Einheit. Jedes Dateipaket ist eine eigene Anfrage. Scheitert ein späteres Paket, können frühere Dateien bereits im Papierkorb liegen. Laden Sie die Ansicht neu, um das Ergebnis zu prüfen. Innerhalb einer Anfrage blockiert eine sichtbare gesperrte Datei oder unzulässige ID das ganze Dateipaket vor der Löschung.

## Fehlerbehebung

**Löschen fehlt.** Ihrer Rolle fehlen beide Löschberechtigungen. Bitten Sie einen Workspace-Admin, die Kopien zu entfernen oder die passende Rollenberechtigung zu gewähren.

**Löschen nicht möglich. meldet „No delete permission“.** Der aktuellen Rolle fehlen beide Löschmöglichkeiten. Bitten Sie einen Workspace-Admin um Bereinigung oder Rollenänderung.

**Die Meldung lautet „This file is locked and cannot be deleted“.** Bitten Sie einen berechtigten Verwalter nur bei gewollter Löschung darum, die direkt an der Datei gesetzte Sperre zu entfernen, oder wählen Sie die Datei ab. Entsperren für die Vorschau ändert weder den gespeicherten Sperrmodus noch die Löschberechtigung. Geben Sie bei **This file is inside a locked folder. Unlock the folder to delete it.** zuerst das gültige Passwort des übergeordneten Ordners ein. Die dadurch erteilte persönliche Entsperrfreigabe kann diese Prüfung erfüllen.

**Die Meldungszahl stimmt nicht mit dem Ergebnis überein.** Bei nur `delete_own_files` begrenzt der Server die Anfrage auf Ihre Uploads. Die Desktop-Erfolgsmeldung verwendet aber die ausgewählte Anzahl. Maßgeblich sind die neu geladenen Ansichten Duplikate und Dateien.

**Einige Dateien wurden vor dem Fehler verschoben.** Das kann zwischen Paketen mit je 500 Dateien geschehen. Laden Sie neu, vergleichen Sie Duplikatgruppen mit Gelöschte Elemente und versuchen Sie es nur für verbleibende geprüfte Kopien erneut.

**Ich habe versehentlich alle Kopien gewählt.** Stellen Sie die nötige Kopie wieder her, solange sie noch im Cloud-Papierkorb liegt. Endgültiges Entfernen ist unumkehrbar und lässt sich hier nicht rückgängig machen.

## Weitere Anleitungen

- [Inhaltsgleiche Duplikate prüfen](/files/review-duplicates)
- [Gelöschte Dateien wiederherstellen](/files/restore-deleted)
