---
{
  "articleId": "hc-batch-add-group",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien einer Gruppe hinzufügen",
  "summary": "Fügen Sie Dateien einzeln derselben Dosya-Gruppe hinzu. Beachten Sie Duplikate, Zugriff und Ordnerbeschränkung sowie die fehlende Sammelaktion.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts und apps/api/src/pages/api/groups/index.ts geprüft. Gruppenänderungen im Produktivbetrieb wurden nicht erneut getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Mehrere Dateien einer Gruppe hinzufügen",
    "Sammelaktionen für Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
Dosya hat derzeit keinen Sammelbefehl **Gruppe hinzufügen**. Web und Mobilgeräte senden je Anfrage nur eine `file_id` oder `folder_id`. Mehrere Dateien müssen Sie daher einzeln zuordnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Gruppenzuordnung: Add to group für einen Eintrag öffnen, Gruppe wählen, Erfolg abwarten, je Eintrag wiederholen und Zuordnung in der Seitenleiste prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gruppenzuordnung: Add to group für einen Eintrag öffnen, Gruppe wählen, Erfolg abwarten, je Eintrag wiederholen und Zuordnung in der Seitenleiste prüfen. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Erstellen Sie die Zielgruppe im selben Workspace. Gruppennamen dürfen höchstens 100 Zeichen haben.
- Sie müssen Workspace-Mitglied sein, das Ziel sehen und Inhaber der persönlichen Gruppe sein. Ordnerbeschränkte Mitgliedschaft erlaubt nur Ziele im zugewiesenen Unterbaum.
- Hinzufügen ändert Organisationsmetadaten. Es verschiebt, kopiert, teilt oder löscht das Cloud-Objekt nicht und benennt es nicht um.

## Schritte

1. Öffnen Sie im Web unter **Dateien** das Kontextmenü der ersten Datei und wählen Sie **Gruppe hinzufügen**. Erwarten Sie bei Mehrfachauswahl keine Gruppen-Sammelaktion.
2. Prüfen Sie im Dialog **Gruppe hinzufügen** die Zeile **Gruppe für _Name_**. Wählen Sie die richtige Gruppe.
3. Warten Sie auf **Zur Gruppe hinzugefügt** mit **datei wurde zu „_Gruppenname_“ hinzugefügt.**
4. Wiederholen Sie dies für jede weitere geprüfte Datei. Führen Sie eine Liste, da jede Anfrage unabhängig gelingt oder scheitert.
5. Öffnen Sie die Gruppe in der Seitenleiste und vergleichen Sie ihre Einträge mit der Liste. Aktualisieren Sie die Ansicht, bevor Sie eine Zuordnung mit ungewissem Ergebnis wiederholen.
6. Öffnen Sie mobil für einen Eintrag den Dialog **_Name_ zur Gruppe hinzufügen**. Wählen Sie eine Gruppe oder **Neue Gruppe**. Auch hier betrifft die Aktion nur ein Ziel.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Dosya-Dateiliste für Acme Studio mit Groups-Seitenleiste und Q4 Launch samt zwei Einträgen." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie jede wiederholte Einzelzuordnung in der sichtbaren Gruppe **Q4 Launch** mit ihren zwei Seitenleisteneinträgen. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Fehler und Teilergebnisse

Ohne Gruppen zeigt das Web **Keine Gruppen** und **Noch keine Gruppen. Erstellen Sie eine in der Seitenleiste.** Bei Listenfehlern erscheint **Ein Fehler ist aufgetreten.** mit **Ihre Gruppen ließen sich nicht laden.** Bei Zuordnungsfehlern erscheint **datei ließ sich der Gruppe nicht hinzufügen.** Die API liefert für Duplikate `File already in this group` mit 409, auch wenn das Web nur allgemein warnt.

Für jede Datei wird eine eigene Anfrage gesendet. Eine Unterbrechung kann daher eine unvollständige Zuordnung hinterlassen. Erfolge bleiben bestehen. Prüfen Sie die Gruppe und ergänzen Sie nur fehlende Einträge. Späteres Entfernen ändert die Gruppenliste, nicht die gespeicherte Datei.

## Erwartetes Ergebnis

Die Gruppe enthält jede Datei, die mit einer eigenen erfolgreichen Anfrage hinzugefügt wurde, ohne doppelte Zuordnung. Alle Quelldateien bleiben mit unveränderten Bytes und Berechtigungen im Originalordner.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Mehrere Dateien auswählen](/files/select-multiple-files)

