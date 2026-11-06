---
{
  "articleId": "hc-copy-file",
  "locale": "de",
  "revision": 1,
  "title": "Datei in einen anderen Ordner kopieren",
  "summary": "Kopieren Sie eine dosya-Datei in einen anderen Ordner. Planen Sie den vollen zusätzlichen Speicher ein. Beheben Sie Namens-, Berechtigungs-, Sperr-, Kontingent- und Live-Photo-Fehler.",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/mobile/app/pick-destination.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/copy.ts und Konflikt-, Kontingent-, Ziel- und Metadatentests geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Datei kopieren",
    "Dateidetails und Kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
Kopieren erstellt eine neue Datei-ID und ein zweites gespeichertes Objekt im selben Workspace. Die Quelle bleibt gleich. Die Workspace-Belegung steigt um die volle Byte-Größe der Quelldatei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="dosya-Kopiervorgang: Quelldatei, Zielauswahl, Speicherreservierung und zwei unabhängige Dateizeilen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Eine erfolgreiche Kopie reserviert zusätzlichen Speicher in voller Dateigröße, bevor die unabhängige Zielzeile hinzukommt. <a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Kopieren braucht `upload_files`, Mitgliedschaft im Quell-Workspace und Zugriff auf Quelle und Ziel innerhalb einer möglichen Ordnerbeschränkung.
- Eine Datei mit eigener Sperre lässt sich nicht kopieren. Auch eine vollständige Sperre übergeordneter Ordner kann die Quelle blockieren. Kopieren aus einer gesperrten WordPress-Sicherung ist erlaubt, hinein dagegen nicht.
- Prüfen Sie Kontingent und die maximale Dateigröße der Zugangsdaten. Kopieren gilt als neue Datei und kann abgelehnt werden, bevor Bytes übertragen werden.
- Wählen Sie ein Ziel ohne den ermittelten Kopienamen. dosya überschreibt keine vorhandene Datei.

## Schritte

1. Wählen Sie den Plattformweg:
   - Mobil: Dateiaktionen öffnen, **Kopie erstellen** wählen, unter **Kopieren nach…** navigieren und **Hier kopieren** antippen.
   - Desktop: **Kopieren nach** wählen, im Dialog **„filename“ kopieren** einen Ordner bestimmen und **Hierher kopieren** drücken.
   - Web: **Kopieren** legt sofort eine Kopie im aktuellen Ordner an. Für ein anderes Ziel kopieren Sie zuerst und nutzen dann **Verschieben …** bei der neuen Zeile.
2. Prüfen Sie bei anderem Ziel, ob der Ordner aktiv ist und zum selben Workspace gehört.
3. Starten Sie den Kopiervorgang einmal und warten Sie auf **Kopiert**, **Erfolgreich kopiert** oder **Eine Kopie wurde diesem Ordner hinzugefügt.**
4. Öffnen Sie das Ziel. Vergleichen Sie Dateiname, Größe und Inhalt mit der Quelle.
5. Prüfen Sie, dass die Quelle weiter existiert. Beide Zeilen lassen sich nun unabhängig umbenennen, verschieben, teilen, versionieren oder löschen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Dateivorschau zum Vergleich der Quelle mit der neu kopierten Zieldatei." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Gleichen Sie Inhalt und Byte-Größe ab. Unterscheiden Sie Quelle und Kopie anhand ihrer getrennten IDs und Pfade. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Im Ziel existieren eine weitere Dateizeile und ein weiteres Objekt. In einem anderen Ordner behält die Kopie den Quellnamen. Im selben Ordner heißt sie ohne ausdrücklichen Namen **Copy of filename**. Inhaltshash und ursprüngliche Zeitstempel bleiben erhalten. Freigaben und spätere Änderungen verbinden die Dateien nicht.

## Fehlerbehebung

- **„You don’t have permission to copy files.“** Der Rolle fehlt `upload_files`.
- **„A file with this name already exists in the target folder.“** Benennen Sie das vorhandene Element um, verschieben Sie es oder wählen Sie ein anderes Ziel. Wiederholtes Kopieren im selben Ordner kann mit **Copy of …** kollidieren.
- **„Target folder not found.“** Laden Sie die Auswahl neu. Der Ordner kann gelöscht, ausgeblendet, veraltet oder außerhalb dieses Workspaces sein.
- **Speicher- oder Dateigrößengrenze.** Geben Sie Speicher frei, erhöhen Sie bei Berechtigung die Workspace-Zuweisung oder nutzen Sie Zugangsdaten mit passender Einzeldateigrenze.
- **Die Live-Photo-Warnung meldet nur ein kopiertes Foto.** Web und Desktop senden eine zweite Anfrage für das Partnervideo. Scheitert sie, ist das Standbild bereits kopiert. Löschen Sie die unvollständige Kopie oder kopieren Sie das Video vor einer Wiederholung gesondert.
- **„Source file not found in storage.“** Metadaten existieren, das gespeicherte Objekt ließ sich aber nicht lesen. Erneutes Kopieren repariert fehlende Quellbytes nicht. Stellen Sie eine intakte Version her oder kontaktieren Sie den Support.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Dateien organisieren](/files/organize-files)
