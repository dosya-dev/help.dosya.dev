---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-App deinstallieren und Cloud-Dateien erhalten",
  "summary": "Prüfen Sie Cloud-Dateien und rein lokale Dateien. Entfernen Sie jedes Synchronisierungspaar und beachten Sie beim Deinstallieren die Datenaufbewahrung unter Windows, macOS oder Linux.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-15 lokal anhand von apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts und apps/desktop/src/renderer/pages/SyncPage.tsx geprüft. Keine Produktionsinstallation wurde deinstalliert.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop deinstallieren, Cloud-Dateien erhalten",
    "Desktop-App: Start, Betrieb und Beenden",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
Die Deinstallation von Dosya sendet keine Cloud-Löschanfragen und löscht keine synchronisierten Ordner. Sichern Sie zuerst rein lokale Arbeit, entfernen Sie aktive Synchronisierungspaare und folgen Sie dann der Deinstallation Ihres Betriebssystems.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Vier Schritte zur sicheren Deinstallation: Paare und Fehler erfassen, Cloud-Objekte in der Web-App prüfen, Paare ohne Dateilöschung entfernen und Cloud-Pfade erneut prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie jedes Paar und prüfen Sie die Cloud unabhängig. Entfernen Sie Zuordnungen ohne Dateilöschung und prüfen Sie nach der Deinstallation erneut die Web-App. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Prüfen Sie bei jedem Paar **Probleme**. Warten Sie wichtige Uploads ab. Prüfen Sie unersetzliche Cloud-Kopien in der Web-App auf Pfad, Größe und lesbaren Inhalt. Kopieren Sie jedes nicht übertragene oder rein lokale Element an einen Speicherort außerhalb des Synchronisierungsstammordners.

Unter Synchronisierung steht: **Das Entfernen eines Synchronisierungspaars beendet die Synchronisierung, löscht aber auf keiner Seite Dateien.** Dies verhindert am besten, dass eine erhaltene Konfiguration nach Neuinstallation die Synchronisierung fortsetzt.

## Schritte

1. Listen Sie jedes Synchronisierungspaar mit Synchronisierungsstammordner, Cloud-Ziel, Modus und allen Dateien unter **N Dateien nicht synchron** auf.
2. Öffnen Sie die Web-App. Prüfen Sie wichtige Cloud-Objekte unabhängig vom Desktop-Client.
3. Sichern Sie rein lokale oder nicht übertragene Elemente in einen Ordner, den Dosya nicht verwaltet.
4. Wählen Sie **Entfernen** im Menü jedes Paars. Prüfen Sie dann, dass lokale und Cloud-Dateien an ihren jeweiligen Speicherorten erhalten bleiben.
5. Deinstallieren Sie Dosya über die reguläre App-Deinstallation Ihres Betriebssystems.
6. Melden Sie sich erneut in der Web-App an und prüfen Sie dieselben Cloud-Pfade. Entscheiden Sie dann, ob erhaltene lokale Ordner nach einer Neuinstallation wiederverwendet werden sollen.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Referenz zu „Desktop-App deinstallieren und Cloud-Dateien erhalten“: Übersichtsseite der Dosya-Desktop-App." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Desktop-App deinstallieren und Cloud-Dateien erhalten“: Übersichtsseite der Dosya-Desktop-App. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Unter Windows löscht der NSIS-Deinstaller `%APPDATA%/dosya` samt Sitzung, Paarkonfiguration und lokalem Synchronisierungsindex. Synchronisierungsordner bleiben bestehen. Die macOS- und Linux-Pakete fordern keine entsprechende automatische Benutzerdatenlöschung an. Die Konfiguration kann daher auf dem Datenträger bleiben.

## Erwartetes Ergebnis

Cloud-Dateien bleiben verfügbar, da Paarentfernung und Deinstallation sie nicht löschen. Lokale Synchronisierungsordner bleiben ebenfalls. Windows löscht Dosyas App-Daten, macOS oder Linux können sie behalten.

Fehlt eine Cloud-Datei vor der Deinstallation, stoppen Sie. Stellen Sie sie aus der lokalen Kopie oder anhand der Belege zum gescheiterten Element wieder her. Das Entfernen des Clients schließt keinen Upload ab, der den Dienst nie erreichte.

## Verwandte Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)

