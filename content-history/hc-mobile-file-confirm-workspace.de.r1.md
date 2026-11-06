---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Aktiven Workspace auf dem Mobilgerät prüfen",
  "summary": "Prüfen Sie auf dem Mobilgerät Workspace, Rolle, Ordnerzugriff, Speicher und Sicherungsziel, bevor Sie Dateien öffnen, teilen, verschieben oder hochladen.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx und apps/mobile/src/files/workspaceStore.ts geprüft. Produktives Verhalten nicht ausgeführt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobilen Datei-Workspace prüfen",
    "Mobile Dateiverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
Die Workspace-Auswahl zeigt oben in **Dateien**, **Sicherung** und **Einstellungen** den Namen und Ihre Rolle. Sie bestimmt den Workspace für die meisten mobilen Listen und Aktionen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Workspace-Prüfung mit Kopfzeile, Auswahldetails, Auswahlhäkchen, zwei Sekunden langer Wechselansicht und Kontrolle unter Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Workspace-Auswahl in der Kopfzeile. Vergleichen Sie Rolle, Ordnerzugriff, Speicher und Sicherungskennzeichen. Wählen Sie den Workspace, warten Sie den Wechsel ab und prüfen Sie Files. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die aktive Auswahl wird auf dem Gerät gespeichert und nach einem Neustart wiederhergestellt. Ist der gespeicherte Workspace nicht verfügbar, wählt dosya nach dem Laden des Zustandsspeichers den ersten verfügbaren Workspace.

## Schritte

1. Lesen Sie den Workspace-Namen in der Kopfzeile, bevor Sie eine Datei öffnen oder eine Aktion ausführen, die Inhalte löscht.
2. Lesen Sie in der zweiten Zeile Ihre Rolle. Bei einer Ordnerbeschränkung steht dort auch der erlaubte Ordner.
3. Tippen Sie auf den Workspace-Namen, um **Ihre Workspaces** zu öffnen.
4. Vergleichen Sie Namen, freien Speicher, Sicherungsschild und gegebenenfalls **Sicherung läuft** der Workspaces.
5. Wählen Sie den gewünschten Workspace. Warten Sie die zwei Sekunden lange Wechselansicht ab, während die Abfragen für diesen Workspace neu geladen werden.
6. Prüfen Sie unter **Dateien** die erwarteten Stammordner oder die leere Ansicht, bevor Sie hochladen, verschieben, teilen oder löschen.

### Bedeutung der Kennzeichen

Ein Häkchen markiert den angezeigten Workspace. Ein Schild kennzeichnet einen Workspace als eingerichtetes Sicherungsziel. Das bedeutet nicht, dass jede aktuelle Dateiaktion diesen Workspace nutzt. **Sicherung läuft** markiert den Workspace des laufenden Sicherungslaufs.

Die Rollenangabe kann Inhaber, Admin oder eine andere eingerichtete Rolle nennen. Bei Zugriff auf nur einen Stammordner ergänzt dosya dessen Namen. Dateien außerhalb dieses Bereichs werden nicht angezeigt. Auch ein Ordnerwechsel in der App macht sie nicht zugänglich.

### Aktionen mit eigenem Workspace-Kontext

Eine Datei aus der Suche oder einem Deep-Link kann zu einem anderen als dem angezeigten Workspace gehören. Der Downloadmanager speichert nach Möglichkeit die Workspace-ID der Datei. Dadurch bleibt eine laufende Übertragung nach einem Wechsel richtig beschriftet. Für neue Ordnernavigation, Suche, Uploads, Kontaktsicherung, Kartenmarkierungen und Duplikatprüfung gilt der Workspace in der Kopfzeile.

Erstellen Sie über diese Auswahl einen Workspace, wird er sofort aktiv. Bei dieser Schnellerstellung können Sie keine Speicherregion wählen. Der Server wählt die nächstgelegene Region.

## Erwartetes Ergebnis

Die Kopfzeile zeigt den gewünschten Workspace und Ihre Rolle. Nach der Wechselansicht zeigt die Dateiliste dessen Inhalt. Weitere Workspace-Aktionen nutzen diese Auswahl, sofern ein dateispezifischer Pfad nicht bereits eine eigene Workspace-ID enthält.

## Weitere Anleitungen

- [Dateien mobil durchsuchen](/files/mobile-browse-files)
- [Datei mobil herunterladen](/files/mobile-download-file)
