---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "de",
  "revision": 1,
  "title": "Workspaces in der Desktop-App wechseln",
  "summary": "Wechseln Sie Dosyas Desktop-Workspace. Prüfen Sie die gespeicherte Auswahl und zugehörige Abfragen und lesen Sie Speicher- und Synchronisierungsanzeigen pro Workspace.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal mit apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx und apps/desktop/src/renderer/pages/SearchPage.tsx geprüft. Kein Workspace in Produktion wurde ausgewählt.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Workspaces wechseln",
    "Desktop-Navigation und Mitteilungen",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
Die Workspace-Auswahl ändert die aktive ID für Desktop-Abfragen zu Dateien, Ordnern, Suche und Übersicht. Ihre Zeilen können auch verfügbaren Speicher und eine kompakte Synchronisierungsanzeige zeigen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Vier Felder: aktuelle Workspace-Auswahl öffnen, zugängliche Zeilen vergleichen, Switching workspace abwarten und Workspace-Inhalte unter Files oder Search prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie einen zugänglichen Workspace und warten Sie die kurze Einblendung ab. Prüfen Sie dann eine Seite, deren Abfrage die neue Workspace-ID nutzt. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Melden Sie sich mit einem Konto an, das mindestens zwei Workspaces angehört.
- Schließen Sie Formulare ab, deren ungespeicherte Werte dem aktuellen Workspace zugeordnet bleiben sollen, bevor Sie den Kontext wechseln.

## Schritte

1. Wählen Sie das Bedienelement des aktuellen Workspaces oben in der Seitenleiste. Das Menü zeigt nur die für das angemeldete Konto zurückgegebenen Workspaces.
2. Prüfen Sie Namen und Symbol jeder Zeile. Bei verfügbaren Speicherdaten zeigt sie `_free_ free of _total_`. Punkt oder Ladeanzeige können Fehler, laufende, pausierte oder abgeschlossene Synchronisierung der Paare anzeigen.
3. Wählen Sie einen anderen Workspace. Ein Häkchen markiert die aktive Zeile. Dosya zeigt **Workspace wird gewechselt…** samt ausgewähltem Symbol und Namen.
4. Warten Sie, bis die Einblendung nach zwei Sekunden schließt. Die Auswahl wird als `dosya_active_workspace` gespeichert. So kann ein späterer Start denselben Workspace anfordern, sofern die Mitgliedschaft noch besteht.
5. Öffnen Sie **Dateien**, **Übersicht** oder die Suche. Prüfen Sie, dass der Inhalt zum gewählten Workspace gehört. Datei- und Suchabfrageschlüssel enthalten die aktive Workspace-ID und rufen dadurch getrennte Daten ab.
6. Ist der gespeicherte Workspace nicht verfügbar, warten Sie, bis Dosya den ersten zugänglichen Workspace auswählt. Öffnen Sie das Menü erneut. Prüfen Sie das Häkchen, bevor Sie etwas hochladen, löschen oder freigeben.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht nach einem Wechsel zur Prüfung des ausgewählten Workspace-Namens und der zugehörigen Inhalte." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie vor Dateiaktionen den Workspace-Namen und eine auf diesen Workspace begrenzte Seite. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Seitenleiste zeigt den neuen aktiven Workspace. Zugehörige Seiten nutzen seine ID. Die Workspace-Liste gilt 10 Sekunden als aktuell und wird bei Fensterfokus neu geladen. Tritt nach der Anmeldung beim ersten Laden ein Fehler auf, folgen drei neue Versuche mit 500 ms Abstand.

Die Synchronisierungsanzeige beschreibt diesem Workspace zugeordnete Paare. Sie bedeutet nicht, dass jeder Eintrag im globalen Aktivitätsprotokoll nach Workspace gefiltert ist. Prüfen Sie vor Aktionen anhand solcher Einträge den Paarnamen.

## Verwandte Anleitungen

- [Desktop-Infobereich nutzen](/desktop/desktop-system-tray)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)

