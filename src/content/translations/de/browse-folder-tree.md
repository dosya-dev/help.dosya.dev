---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "de",
  "revision": 1,
  "title": "In tiefen Ordnerbäumen navigieren",
  "summary": "Nutzen Sie Pfadnavigation und Zielordnerbäume. Beachten Sie das Laden bei Bedarf, 250 ms Suchverzögerung, höchstens 50 Treffer, Rollenbeschränkung und Bestätigung.",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/components/folder-tree.tsx und apps/web/src/lib/folders.ts geprüft. Produktive Navigation wurde nicht erneut getestet. Begrenzte Korrektur der Leeransicht am 2026-10-22 anhand von apps/web/src/components/folder-tree.tsx geprüft: Bei leerer Stammliste erscheint während rootsLoading ein Ladesymbol. Erst nach dieser Ladeprüfung erscheint Noch keine Ordner. Datum und Geltungsumfang der Gesamtprüfung und der Aufnahmen bleiben unverändert. Keine Navigation im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Ordnerbaum durchsuchen",
    "Ordnerverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
dosya bietet zwei verwandte Ordneransichten: Die Hauptansicht **Dateien** öffnet jeweils einen Pfad mit Pfadnavigation. Verschiebe- und Speicherdialoge zeigen einen Zielbaum, der bei Bedarf geladen wird.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="Ordnernavigation: Pfadabschnitten folgen, Auswahlordner bei Bedarf aufklappen, nach 250 ms suchen, genaues Ziel wählen und einmal bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ordnernavigation: Folgen Sie den Pfadabschnitten, klappen Sie Auswahlordner bei Bedarf auf, warten Sie 250 ms bei der Suche, wählen Sie das genaue Ziel und bestätigen Sie einmal. <a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Vor dem Start

- Prüfen Sie den aktiven Workspace. **Stammordner** bezeichnet die höchste Ebene, die Ihre Rolle erreicht. Ordnerbeschränkte Mitglieder verlassen damit nicht ihren zugewiesenen Ausgangsordner.
- Gesperrte, ausgeblendete oder sonst nicht zugängliche Zweige können fehlen oder abgewiesen werden.
- Das Öffnen und Auswählen von Ordnern liest nur Daten, bis Sie eine Aktion wie **Move here** oder **Hier speichern** bestätigen.

## Schritte

1. Öffnen Sie unter **Dateien** eine Ordnerzeile. Der Inhaltsbereich zeigt diesen Ordner und die Pfadnavigation ergänzt seinen Namen.
2. Folgen Sie den einzelnen Ebenen. Wechseln Sie über die Pfadnavigation zu einem bekannten übergeordneten Ordner zurück. Prüfen Sie, ob der sichtbare Inhalt zum erwarteten Pfad gehört.
3. Öffnet Verschieben oder Speichern eine Zielauswahl, klappen Sie **Stammordner** oder einen sichtbaren Ordner auf. Direkte Unterordner werden bei Bedarf geladen. Der ganze Workspace-Baum wird nicht heruntergeladen.
4. Nutzen Sie bei langen Hierarchien **Ordner suchen…**. Die Suche wartet nach der Eingabe 250 ms und liefert höchstens 50 Servertreffer mit übergeordnetem Pfad.
5. Wählen Sie genau die Zielzeile. Falls Sie Ordner erstellen dürfen, nutzen Sie **Neuer Ordner in „name“** oder **Neuer Ordner auf der Hauptebene**. Bei Erfolg erscheinen **Ordner erstellt** und **„name“ ist einsatzbereit.**
6. Prüfen Sie den markierten Ordner und die Pfadnavigation, bevor Sie die Aktion bestätigen. Schließen Sie den Dialog vorher, bleiben Dateien unverändert.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Englischer Verschiebedialog: Search folders, Root, gewählter Ordner Projects, zwei gleichrangige Ordner, New folder in Projects, Cancel und Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die gezeigte Auswahl markiert **Projects** unter **Root**. Nichts wird verschoben, bevor Sie die sichtbare Schaltfläche **Move** drücken. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Leere Ansichten und Fehler

Eine leere Stammliste zeigt nach dem Laden **Noch keine Ordner**. Die Suche kann **Keine Ordner für „query“** melden. Bei misslungener Erstellung erscheint **Ordner ließ sich nicht erstellen**. Haben sich Rolle oder Sperre bei geöffnetem Dialog geändert, laden Sie den Workspace neu und folgen Sie erneut dem Pfad. Nehmen Sie nicht an, dass eine veraltete Zeile noch beschreibbar ist.

Die Zielauswahl ändert den Pfad unter Dateien nicht. Ebenso bestätigt die Navigation im Hauptbereich weder ein ausstehendes Verschieben noch das Speichern eines Archiveintrags.

## Erwartetes Ergebnis

Die Pfadnavigation unter Dateien zeigt den geöffneten Inhaltsordner. Eine Zielauswahl markiert das gewünschte zugängliche Ziel. Kein Objekt wechselt den Pfad, bevor seine gesonderte Bestätigung erfolgreich war.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien oder Ordner verschieben und umbenennen](/files/move-and-rename)
