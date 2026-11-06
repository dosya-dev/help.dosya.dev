---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "de",
  "revision": 1,
  "title": "Ein Ziel für einen Cloud-Import wählen",
  "summary": "Prüfen Sie das Ziel der aktuellen Cloud-Importfunktion. Wählen Sie zuerst den aktiven Workspace und bestätigen Sie den Stammordner vor der Übertragung.",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "Importziel",
    "Cloud-Import Zielordner",
    "Importdateien auswählen",
    "Google Drive Ziel",
    "OneDrive Ziel",
    "Dropbox Ziel",
    "Cloud-Speicher-Integration",
    "dosya-Hilfe"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
Die veröffentlichten Einrichtungsseiten für Google Drive, OneDrive und Dropbox übergeben derzeit `destFolderId=null`. Die Auswahl importiert daher in den Stammordner des aktiven Workspaces. Maßgeblich ist die Fußzeile mit **Import nach den Workspace-Stamm**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="Wechseln Sie vor dem Cloud-Import zum Ziel-Workspace. Prüfen Sie Mitgliedschaft und Upload-Berechtigung. Die Fußzeile muss den Workspace-Stamm als Ziel nennen. Suchen Sie nach Abschluss das importierte oberste Element im aktiven Workspace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wechseln Sie vor dem Cloud-Import zum Ziel-Workspace. Prüfen Sie Mitgliedschaft und Upload-Berechtigung. Die Fußzeile muss den Workspace-Stamm als Ziel nennen. Suchen Sie nach Abschluss das importierte oberste Element im aktiven Workspace. <a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wechseln Sie vor dem Öffnen der Dienstseite zum Workspace, der die Dateien erhalten soll.
2. Prüfen Sie Ihre Upload-Rolle. Ohne Mitgliedschaft meldet die API **Not a member of this workspace**, bei fehlender Rollenberechtigung **No upload permission**.
3. Wählen Sie **Importieren** beim Konto, markieren Sie eine geprüfte Datei oder einen Ordner und lesen Sie vor dem Absenden die Fußzeile.
4. Dort muss die gewünschte Anzahl mit **Import nach den Workspace-Stamm** stehen. Stoppen Sie, falls Sie eine Auswahl für einen Unterordner erwartet haben.
5. Wählen Sie **Importieren** und warten Sie auf **Import gestartet**. Damit stehen Workspace und das leere Stammordnerziel für den Import fest.
6. Öffnen Sie nach Abschluss den aktiven Workspace-Stammordner und suchen Sie die oberste importierte Datei oder den gewählten Ordner.

Die Dialogkomponente kann eine Ordner-ID annehmen. Die API prüft, ob dieses Ziel besteht und nicht gelöscht ist. Keine veröffentlichte Dienstseite übergibt derzeit eine solche ID. Leiten Sie aus reiner Testunterstützung kein Unterordnerziel ab. Ein gewählter Quellordner wird am Workspace-Stamm erstellt oder wiederverwendet. Seine Nachfahren werden darunter zugeordnet.

## Erwartetes Ergebnis

Der Import erscheint im aktiven Workspace-Stammordner. Gewählte Quelldateien landen direkt dort. Ein gewählter Quellordner erscheint als oberster Ordner. Sein Teilbaum wird im Hintergrund ermittelt.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Cloud-Import verfolgen](/integrations/import-progress)
- [Aus Google Drive importieren](/integrations/google-drive)
- [Dateien nach dem Import ordnen](/files/organize-files)
