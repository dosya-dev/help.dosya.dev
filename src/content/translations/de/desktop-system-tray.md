---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "de",
  "revision": 1,
  "title": "dosya im Infobereich oder in der Menüleiste nutzen",
  "summary": "Prüfen Sie alle Synchronisierungspaare im dosya-Menü. Pausieren, starten oder steuern Sie Übertragungen, öffnen Sie einen Ordner oder die App und prüfen Sie dort das Ergebnis.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-15 lokal anhand von apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts und deren Tests geprüft. Menüaktionen nicht erneut mit Produktivversionen getestet.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop-Infobereich",
    "Desktop-App starten und beenden",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
Das dosya-Symbol im Infobereich oder der Menüleiste fasst alle eingerichteten Synchronisierungspaare zusammen. Es bietet Aktionen für das gesamte Synchronisierungsmodul und einzelne Ordner. Es wählt keinen aktiven Workspace und keine Desktop-Sitzung aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="Vier Schritte im dosya-Menü: Gesamtstatus lesen, Synchronisierungspaar und Zustand zuordnen, Aktion ausführen und in der App prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie anhand von Zusammenfassung und Paarbezeichnungen die passende Synchronisierungsaktion. Prüfen Sie anschließend denselben Zustand auf der Synchronisierungsseite. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Suchen Sie das dosya-Symbol im Windows-Infobereich, der macOS-Menüleiste oder dem entsprechenden Bereich Ihrer Linux-Desktop-Umgebung. Ein Klick öffnet das Hauptfenster. Windows unterstützt auch Doppelklick.

## Schritte

1. Öffnen Sie das Menü am dosya-Symbol und lesen Sie vor einer Aktion die deaktivierte Zeile **Synchronisierung: {summary}**.
2. Prüfen Sie die Einträge **workspaceName/remoteFolderName - {status}**, um das betreffende Synchronisierungspaar zu finden.
3. Wählen Sie **Pausieren** oder **Fortsetzen** für das Synchronisierungsmodul oder **Alles synchronisieren** für eine sofortige Prüfung.
4. Nutzen Sie **Synchronisierungsordner öffnen** für einen zugeordneten lokalen Pfad. Über **Datei hochladen…** öffnen Sie die Seite **Hochladen** und wählen Sie dort eine Datei.
5. Wählen Sie **dosya öffnen** oder klicken Sie auf das Symbol, um das Hauptfenster in den Vordergrund zu holen.
6. Öffnen Sie in der App **Synchronisierung**. Prüfen Sie denselben Paarzustand, die Zahl nicht übertragener Dateien oder die fortgesetzte Aktivität.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Referenz zu dosya im Infobereich: Desktop-App mit aktivem Workspace und Navigation." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referenz zu dosya im Infobereich: Desktop-App mit aktivem Workspace und Navigation. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Paarbezeichnungen zeigen **Synchronisiert**, **Synchronisierung…**, **Pausiert**, **Fehler**, **Wartet**, **Offline**, **Aktion erforderlich** oder **Berechtigung nötig**. Gesamtmeldungen können Wartungspause, Fehler, Offline-Paare, nötige Aktionen, laufende oder fehlende Dateiübertragungen, pausierte Paare oder **Alles synchronisiert** anzeigen. Der Hinweistext folgt `dosya - {summary}`.

Das Menü wird höchstens einmal pro Sekunde neu aufgebaut. Schnell wechselnde Zahlen können der Synchronisierungsseite daher kurz hinterherlaufen. **dosya beenden** beendet den Client. Das Fenster zu schließen oder auszublenden ist eine andere Aktion.

## Erwartetes Ergebnis

Die gewählte Menüaktion wirkt auf das gewünschte Synchronisierungspaar oder das gesamte Modul. Nach dem Neuladen zeigt die Synchronisierungsseite denselben zugrunde liegenden Zustand.

Weicht die Zahl im Menü kurz von der Synchronisierungsseite ab, warten Sie mindestens eine Sekunde und öffnen Sie das Menü erneut. Der Neuaufbau ist auf einmal pro Sekunde begrenzt und nutzt den jeweils neuesten Zustand.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Desktop-Synchronisierung untersuchen](/desktop/sync-issues)
