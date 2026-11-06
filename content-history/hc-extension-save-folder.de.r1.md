---
{
  "articleId": "hc-extension-save-folder",
  "locale": "de",
  "revision": 1,
  "title": "Speicherziel der Browser-Erweiterung wählen",
  "summary": "Wählen Sie einen zugänglichen Workspace und Ordner. Klären Sie, wann neue Ordner als Unterordner angelegt werden, und testen Sie das Ziel, bevor Sie private Inhalte aufnehmen.",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, DestinationRow.tsx, state.ts, lib/store/prefs.ts und lib/background/handlers.ts geprüft: Auswahllabels, fünf letzte Ziele, einstündiger Cache, übergeordneter Ordner bei Erstellung und Zielbindung je Aufnahme. Nur lokale Repository-Belege; keine produktive Anfrage.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "Speicherordner der Browser-Erweiterung",
    "Speicherziel unter Saving to",
    "Cloud-Speicher-Ordner wählen",
    "Workspace der Erweiterung",
    "Ordner mit Erweiterung erstellen"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
**Saving to** legt das Upload-Ziel jeder neuen Browseraufnahme fest. Wählen Sie das Ziel vor der Aufnahme. Spätere Änderungen verschieben keine Dateien in der Warteschlange oder bereits gespeicherte Dateien.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Zielwahl mit Saving to, Workspace-Auswahl, Ordnersuche und Testaufnahme im gewählten dosya-Ordner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie <strong>Saving to</strong> und wählen Sie den Workspace und Ordner. Prüfen Sie die Auswahl mit einer kleinen Aufnahme, die Sie an diesem Speicherort wiederfinden. <a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Inhalt der Ordnerauswahl

Die Erweiterung zeigt normale Workspaces des verbundenen Kontos, keine Vault-Workspaces. Bei mehreren normalen Workspaces erscheint eine Workspace-Auswahl. Bei der ersten Verbindung wird zunächst der Stammordner des ersten verfügbaren Workspaces genutzt, bis Sie einen Ordner wählen.

Unter **Recent** bleiben bis zu fünf gewählte Ziele gespeichert, das neueste zuerst. **Folders** zeigt den aktuellen Ordnerbaum des Workspaces. **Search folders** sucht nach Namen unabhängig von Groß- und Kleinschreibung. Ergebnisse können eine Stunde im Cache bleiben. Anderswo erstellte Ordner erscheinen daher möglicherweise verzögert.

## Schritte: Bestehendes Ziel wählen

1. Öffnen Sie das Popup **Save to dosya** über die Browserleiste und prüfen Sie die Konto-E-Mail-Adresse.
2. Öffnen Sie die Ordnerschaltfläche neben **Saving to**.
3. Wählen Sie über die Workspace-Auswahl den richtigen Workspace, sofern sie angezeigt wird.
4. Geben Sie unter **Search folders** einen Namensteil ein oder durchsuchen Sie **Folders**.
5. Wählen Sie den gewünschten Ordner. Die Auswahl schließt sich und die Zielzeile zeigt `Workspace / Folder`.
6. Speichern Sie ein unbedenkliches Beispiel. Warten Sie unter **Recent saves** auf das grüne Häkchen und öffnen Sie über den abgeschlossenen Eintrag die gespeicherte Datei.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit aktuellem Workspace und Ordner unter Saving to oberhalb der Aktionen zur Aufnahme." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Die Pfadleiste neben <strong>Saving to</strong> zeigt das Ziel für den nächsten Screenshot, die nächste Textauswahl oder Bildspeicherung. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ordner in der Erweiterung erstellen

Geben Sie unter **New folder here** einen Namen ein und wählen Sie das Plussymbol. Die Workspace-Rolle des Kontos muss das Erstellen von Ordnern erlauben.

Der Speicherort hängt vom gewählten Workspace ab:

- Bleiben Sie im Workspace des aktuellen Ziels, wird der neue Ordner innerhalb dieses Zielordners erstellt.
- Wechseln Sie in einen anderen Workspace, wird der neue Ordner in dessen Stammordner erstellt.

Der neue Ordner wird sofort als Ziel unter **Saving to** festgelegt. Der Cache seines Workspaces wird geleert, damit die neue Ordnerliste ihn enthält. Vorherige Aufnahmen werden nicht verschoben.

## Zielregeln für wartende Vorgänge

Workspace und Ordner werden bei der Aufnahme festgelegt. Wechseln Sie das Ziel, während ein Upload wartet, behält dessen Eintrag den ursprünglichen Ordner. Nur spätere Aufnahmen nutzen die neue Auswahl.

Bei abgeschlossenen Einträgen steht der Ordner unter dem Dateinamen. Das Popup zeigt bis zu 10 der letzten Einträge. Öffnen Sie mit **Open dosya** die vollständige Dateiliste, statt sich auf die kurze Aktivitätsansicht zu verlassen.

## Erwartetes Ergebnis

Die Zielpfadleiste nennt den gewählten Workspace und Ordner. Eine neue Testaufnahme wird genau dort gespeichert. Vor dem Wechsel aufgenommene Elemente nutzen weiterhin den bei ihrer Aufnahme festgelegten Ordner.

## Probleme mit fehlenden oder unbrauchbaren Ordnern beheben

**Ein neuer Ordner fehlt.** Haben Sie ihn in der Ordnerauswahl erstellt, schließen und öffnen Sie diese nach der Erstellung erneut. Wurde er in einem anderen Client erstellt, kann der alte Ordnerbaum bis zu eine Stunde im Cache der Erweiterung bleiben.

**Das Plus erstellt keinen Ordner.** Prüfen Sie, ob Ihre Rolle das Erstellen von Ordnern erlaubt. Andernfalls lehnt der Server die Anfrage mit **You don't have permission to create folders** ab. Der Inhaber oder ein Admin kann die Berechtigung erteilen oder den Zielordner erstellen.

**Die Testzeile meldet You don't have upload permission in this workspace.** Ein sichtbarer Ordner allein berechtigt nicht zum Hochladen von Dateien. Bitten Sie einen Workspace-Admin um Upload-Berechtigung oder wählen Sie einen Workspace, in dem Ihre Rolle Uploads erlaubt.

**Der Upload meldet Destination folder not found.** Der Zielordner wurde gelöscht, für Ihre Rolle ausgeblendet oder ist anderweitig unzugänglich. Wählen Sie unter **Saving to** einen vorhandenen Ordner und erfassen Sie das Element erneut. Ein erneuter Versuch mit dem alten Eintrag nutzt weiterhin dessen altes Ziel.

**Die Liste ist nach Verbindung leer.** Prüfen Sie die Konto-E-Mail-Adresse und die Mitgliedschaft in einem normalen Workspace. Konten mit ausschließlich Vault-Workspaces haben kein zulässiges Ziel für die Erweiterung.

## Verwandte Anleitungen

- [Bilder, Text und Screenshots aus dem Browser speichern](/extension/save-from-browser)
- [Fehlendes Erweiterungsziel wiederfinden](/extension/extension-destination-missing)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
