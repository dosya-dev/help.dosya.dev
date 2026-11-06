---
{
  "articleId": "hc-move-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner mit seinem Inhalt verschieben",
  "summary": "Verschieben Sie einen ganzen dosya-Ordnerbaum ohne Datenkopie. Beheben Sie Probleme mit Rollen, Aufbewahrungssperren, Namen, Zielen und zyklischen Pfaden sicher.",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/move.ts und apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Ordner verschieben",
    "Ordnerverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
Verschieben ordnet einen Ordner samt aktivem Unterbaum im selben Workspace einem neuen übergeordneten Ordner zu. Dateien darunter werden weder hochgeladen, dupliziert noch neu verschlüsselt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="Ordner in dosya verschieben: Quellpfad prüfen, Ziel wählen, zyklische Ziele ausschließen und neuen Pfad laden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Ziel wird zum neuen übergeordneten Ordner des verschobenen Stamms. Alle verschachtelten Dateien und Ordner bleiben darunter zugeordnet. <a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Ihre Rolle braucht `rename_folders`. Diese Berechtigung gilt bei dosya auch für strukturelles Verschieben von Ordnern.
- Bei ordnerbeschränkter Mitgliedschaft muss die Quelle im zugewiesenen Unterbaum liegen. Für das Ziel prüft die API nur, ob es ein aktiver, sichtbarer Ordner desselben Workspaces ist. Die Zielauswahl kann weniger Einträge zeigen. Der Verschiebe-Endpunkt wendet die Quell-Ordnerbeschränkung jedoch nicht auf das Ziel an.
- Gesperrte WordPress-Sicherungen lassen sich weder verschieben noch umbenennen. Auch andere Ordner dürfen nicht in ihren geschützten Baum verschoben werden.
- Prüfen Sie das Ziel auf einen gleichnamigen Ordner. Verschieben führt nie zwei Ordnerbäume zusammen.

## Schritte

1. Öffnen Sie unter **Dateien** das Quellordnermenü. Wählen Sie in Web oder Desktop **Verschieben …**. Mobil heißt die Aktion **Verschieben nach…**.
2. Wählen Sie unter **In Ordner verschieben** oder **Verschieben nach…** den neuen übergeordneten Ordner. Für den Workspace-Stamm belassen Sie die Auswahl auf der obersten Ebene.
3. Prüfen Sie, dass der Zielpfad nicht innerhalb der Quelle liegt.
4. Wählen Sie **Verschieben** oder **Hierher verschieben**. Warten Sie auf **Verschoben** oder **Erfolgreich verschoben**.
5. Laden Sie den bisherigen übergeordneten Ordner neu. Prüfen Sie, dass der verschobene Ordner dort fehlt.
6. Öffnen Sie das Ziel. Prüfen Sie die neue Pfadnavigation und stichprobenartig verschachtelte Dateien und Unterordner.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="dosya-Auswahl Move to folder zum Bestimmen eines aktiven übergeordneten Ziels für einen ganzen Unterbaum." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie den übergeordneten Zielordner für den verschobenen Stamm. Seine Inhalte müssen nicht einzeln ausgewählt werden. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ordner-ID und gespeicherter Name bleiben gleich. Alle Beziehungen zu Nachfahren bleiben erhalten. Der Workspace-Speicher ändert sich nicht. Pfadbasierte Programme sehen nach dem nächsten Laden der Liste oder des Synchronisierungsabbilds den alten Pfad verschwinden und den neuen erscheinen.

## Fehlerbehebung

- **„You don’t have permission to move folders.“** Bitten Sie einen Admin um `rename_folders` oder lassen Sie ein berechtigtes Mitglied den Ordner verschieben.
- **„Destination folder not found.“** Das Ziel ist gelöscht, für Ihre Rolle ausgeblendet, in einem anderen Workspace oder in der Auswahl veraltet. Laden Sie neu und wählen Sie ein sichtbares Ziel.
- **„Folder is already here.“** Der gewählte übergeordnete Ordner ist bereits der aktuelle. Brechen Sie ohne Wiederholung ab.
- **„Cannot move a folder into itself“ oder „Cannot move a folder into its own subfolder.“** Wählen Sie eine höhere Ebene oder einen anderen Zweig. Kein Teil des Baums wurde geändert.
- **„A folder with this name already exists in the target folder.“** Benennen Sie zuerst einen der gleichrangigen Ordner um. dosya hält beide Bäume getrennt und überschreibt nichts.
- **Der alte Pfad bleibt in einem eingebundenen Programm sichtbar.** Laden Sie dort die Ordnerliste neu. Die API macht Web-, Synchronisierungs-, WebDAV- und S3-Pfad-Caches ungültig. Ein Programm kann seine eigene alte Ansicht trotzdem kurz anzeigen.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)
