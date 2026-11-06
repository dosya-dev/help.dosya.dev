---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Konto und Workspace der Erweiterung prüfen",
  "summary": "Prüfen Sie vor der Aufnahme die Konto-E-Mail-Adresse und das Ziel unter Saving to. Klären Sie, welchen Workspace und Ordner ein Browserinhalt in der Warteschlange nutzt.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/api/routes.ts geprüft. Produktivverhalten zu „Konto und Workspace der Erweiterung prüfen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "Workspace der Erweiterung prüfen",
    "Aufnahmedetails der Browser-Erweiterung",
    "dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
Die Erweiterung zeigt Konto und Ziel getrennt an: Die Kontoschaltfläche in der Kopfzeile enthält die E-Mail-Adresse des angemeldeten Kontos. **Saving to** nennt den Workspace und Ordner für die nächste Aufnahme.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Vier Felder: Konto-E-Mail unter Account, Ziel unter Saving to, Zielauswahl und abgeschlossener Testeintrag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie das Browserprofil und die E-Mail unter Account. Prüfen Sie, ob die Aufnahme in der Warteschlange den gewünschten Workspace und Ordner nutzt. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Save to dosya** im Browserprofil für diese Aufnahme. Prüfen Sie die unter **Account** angezeigte E-Mail-Adresse.
2. Lesen Sie **Saving to** im Format `<workspace> / <folder>`. Ohne gespeichertes Ziel zeigt die Schaltfläche **Choose a folder**.
3. Öffnen Sie die Zielzeile. Wechseln Sie in **Choose a folder** den Workspace, falls eine Workspace-Auswahl erscheint. Durchsuchen Sie die Ordnerliste und wählen Sie den richtigen Ordner.
4. Fehlt im Konto eine gespeicherte Auswahl, prüfen Sie den automatisch gewählten Stammordner genau. Die Erweiterung wählt den ersten zulässigen unverschlüsselten Workspace. Vault-Workspaces werden nicht angeboten.
5. Erfassen Sie ein unbedenkliches Testelement. Spätere Änderungen an **Saving to** gelten für neue Aufnahmen und ändern das Ziel des Tests in der Warteschlange nicht.
6. Öffnen Sie den abgeschlossenen Testeintrag unter **Recent saves**. Prüfen Sie, ob die Ordnerbeschriftung mit dem Workspace und Ordner aus Schritt 3 übereinstimmt.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit Kontoangaben, der Zeile Saving to und Aktionen zur Aufnahme." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Die E-Mail-Adresse gibt das dosya-Konto an. Die kombinierte Beschriftung Saving to zeigt das Ziel. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Popup zeigt die gewünschte E-Mail-Adresse und `<workspace> / <folder>`. Das gespeicherte Testelement öffnet sich an diesem Ziel. Die Auswahl bleibt nach dem Schließen und erneuten Öffnen des Popups erhalten.

Es werden nur die letzten fünf Ziele gespeichert. Bei einem einzigen zulässigen Workspace kann die Workspace-Auswahl in der Ordnerauswahl entfallen.

## Verwandte Anleitungen

- [Aus dem Browser speichern](/extension/save-from-browser)
- [Speicherordner wählen](/extension/extension-save-folder)
