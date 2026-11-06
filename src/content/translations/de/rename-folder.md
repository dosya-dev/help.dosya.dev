---
{
  "articleId": "hc-rename-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner ohne Inhaltsverlust umbenennen",
  "summary": "Benennen Sie einen dosya-Ordner um, ohne Inhalte zu verschieben oder neu hochzuladen. Beachten Sie Namensgrenzen und beheben Sie Namens- oder Berechtigungskonflikte.",
  "category": "files",
  "articleSlug": "rename-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/rename.ts, packages/shared/src/validation/policy.ts und Umbenennungskonflikttests geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Ordner umbenennen",
    "Ordnerverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "47f2ec9de66b02a2d2d2779163851f64e174d1844004d321e8529a5292b7c4da"
}
---
Umbenennen ändert einen Ordnernamen unter demselben übergeordneten Ordner. Ordner-ID, Nachfahren, gespeicherte Dateibytes und Workspace-Belegung bleiben gleich.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-folder-workflow-map-2026-10-14.webp" alt="dosya-Dialog Rename: Der Ordnername ändert sich. Übergeordneter Ordner und Unterbaum bleiben gleich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Umbenennen schreibt einen neuen Namen in dieselbe Ordnerzeile und aktualisiert pfadbasierte Listen des übergeordneten Ordners. <a class="workflow-map-full" href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Ihre Rolle braucht `rename_folders`. Ohne diese Berechtigung blenden Web, App und Desktop **Umbenennen** aus.
- Ein Ordnername ist ein Pfadabschnitt mit 1 bis 100 Zeichen nach dem Entfernen äußerer Leerzeichen. `/`, `\`, Steuerzeichen, `.` und `..` sind unzulässig.
- Prüfen Sie den übergeordneten Ordner auf einen aktiven gleichnamigen Ordner. Der Server lehnt Konflikte ab, statt Ordner zusammenzuführen.
- Enthält ein Ordner eine geschützte Sicherungszuordnung oder liegt er in einer gesperrten WordPress-Sicherung, lässt er sich erst umbenennen, wenn die Aufbewahrungssperre es erlaubt.

## Schritte

1. Öffnen Sie das Kontext- oder Aktionsmenü. Wählen Sie **Umbenennen**.
2. Ersetzen Sie den Namen im Dialog **Umbenennen**. Geben Sie keinen verschachtelten Pfad ein. Nutzen Sie **Verschieben …**, um den übergeordneten Ordner zu ändern.
3. Wählen Sie **Umbenennen** oder drücken Sie Enter.
4. Warten Sie auf **Umbenannt** oder **ordner wurde umbenannt.**
5. Laden Sie den aktuellen übergeordneten Ordner neu und öffnen Sie den umbenannten Ordner.
6. Prüfen Sie mit der Pfadnavigation und einer verschachtelten Datei, ob der Unterbaum weiter verfügbar ist.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="dosya-Ordnerbaum mit neu benanntem Ordner unter demselben übergeordneten Ordner." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Der umbenannte Eintrag bleibt auf derselben Ebene. Für Synchronisierung und Protokollprogramme ändert sich nur sein Pfadabschnitt. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Dieselbe Ordner-ID steht unter demselben übergeordneten Ordner mit neuem Namen. Unterordner und Dateien werden nicht neu geschrieben. ID-basierte Freigaben verweisen weiter auf denselben Ordner. WebDAV, S3, Desktop-Synchronisierung und lokale Lesezeichen mit altem Pfad müssen dagegen den neuen Pfad übernehmen.

## Fehlerbehebung

- **„Name erforderlich“** Geben Sie mindestens ein Zeichen ein, das kein Leerzeichen ist.
- **„Der Name ist zu lang (max. 100).“** Kürzen Sie den Ordnernamen. Gezählt wird nach dem Entfernen äußerer Leerzeichen.
- **„Der Name enthält ungültige Zeichen.“** Entfernen Sie Trenn- und Steuerzeichen oder die ganzen Namen `.` und `..`.
- **„A folder with this name already exists in this folder.“** Wählen Sie einen eindeutigen Namen unter gleichrangigen Ordnern. Die abgelehnte Anfrage lässt den ursprünglichen Namen und die Inhalte unverändert.
- **„You don’t have permission to rename folders.“** Bitten Sie einen Workspace-Admin um `rename_folders`.
- **Der alte Name erscheint auf einem anderen Gerät.** Laden Sie dessen Ordnerliste neu oder warten Sie auf das nächste Synchronisierungsabbild. Erstellen Sie keinen zweiten Ordner wegen einer veralteten Anzeige.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)
