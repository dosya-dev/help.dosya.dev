---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "de",
  "revision": 1,
  "title": "Im Browser gespeichertes Element umbenennen",
  "summary": "Speichern Sie unter dem erzeugten Namen. Öffnen Sie die fertige Datei in Dosya und nutzen Sie nach dem Upload Umbenennen. Behalten Sie dabei die Dateiendung.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/rename.ts geprüft. Produktivverhalten zu „Im Browser gespeichertes Element umbenennen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "Mit der Erweiterung gespeicherte Datei umbenennen",
    "Aufnahmedetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
Vor dem Upload bietet die Erweiterung kein Dateinamenfeld. Speichern Sie unter dem erzeugten Namen, öffnen Sie den fertigen Eintrag in Dosya und benennen Sie die Datei dort um.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Vier Felder: erzeugten Namen übernehmen, fertige Datei über ihre ID öffnen, Rename in Dosya wählen und umbenannte Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Erweiterung erzeugt den ursprünglichen Namen. Benennen Sie die fertige Datei in Dosya um und prüfen Sie Endung, Inhalt und Ziel. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie das Erweiterungsziel und speichern Sie einen Screenshot, eine Textauswahl oder ein Webseitenbild einmal. Ein Titelfeld vor dem Speichern gibt es nicht.
2. Notieren Sie den erzeugten Namen unter **Recent saves**. Screenshots enthalten Seitentitel und lokale Zeit mit Datum. Textauswahlen nutzen Seitentitel mit `.txt`, Bilder möglichst den Quelldateinamen.
3. Warten Sie auf das Fertig-Häkchen und öffnen Sie über den Zeileninhalt genau diese Datei anhand ihrer Datei-ID in Dosya.
4. Wählen Sie im Dateiaktionsmenü **Umbenennen**. Dafür benötigen Sie die Workspace-Berechtigung `rename_files`.
5. Geben Sie einen hilfreichen neuen Namen mit der gewünschten Endung ein und bestätigen Sie den Dialog **Umbenennen**. Die Web-App meldet **Umbenannt** oder **Umbenennen nicht möglich.**
6. Öffnen Sie die Datei erneut und prüfen Sie den neuen Namen, die Endung, die Vorschau und das Ziel, ohne erneut im Browser aufzunehmen.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya ohne Dateinamenfeld, mit Ziel und Aufnahmeaktionen." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Das Popup erzeugt Namen automatisch. Das Umbenennen erfolgt daher nach dem Upload in Dosya. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der ursprüngliche Erweiterungsupload bleibt eine einzelne Datei. Nach erfolgreichem **Umbenennen** zeigt Dosya den eingegebenen Namen. Inhalt und Ziel ändern sich nicht.

Fehlt **Umbenennen** oder meldet die API einen Berechtigungsfehler, bitten Sie einen Workspace-Admin um eine Rolle mit `rename_files` oder behalten Sie den erzeugten Namen.

## Verwandte Anleitungen

- [Aus dem Browser speichern](/extension/save-from-browser)
- [Speicherordner wählen](/extension/extension-save-folder)
