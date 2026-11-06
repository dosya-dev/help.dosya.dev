---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "de",
  "revision": 1,
  "title": "Den Offline-Status der Desktop-Synchronisierung verstehen",
  "summary": "Verstehen Sie den Offline-Status und die Verbindungsprüfung alle 30 Sekunden. Prüfen Sie anhand der Aktivität, ob ein bestehendes Paar nach erneuter Verbindung weiterarbeitet.",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/main/sync/network-errors.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/tray.ts und apps/desktop/src/main/sync-status-summary.ts geprüft. Es wurde kein Ausfall im Produktivbetrieb ausgelöst.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "Desktop-Synchronisierung offline",
    "Erweiterte Desktop-Synchronisierung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**Offline** bedeutet, dass das Desktop-Synchronisierungsmodul dosya gerade nicht erreicht. Das Paar und lokale Dateien bleiben erhalten. Die App prüft erneut, ob eine nutzbare Sitzung besteht, statt eine neue Einrichtung zu verlangen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="Vier Schritte bei Offline-Synchronisierung: Status und Aktivitätsmeldung prüfen, Verbindung herstellen, Wiederherstellungsprüfung abwarten und fortgesetzte Arbeit prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verbinden Sie das bestehende Paar erneut. Bestätigen Sie anhand seiner Aktivität und des Dateiergebnisses die automatische Wiederherstellung ohne Neuanlegen. <a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Öffnen Sie **Synchronisierung**. Erkennen Sie das Paar an Workspace, Cloud-Ordner und lokalem Stammordner. Es kann **Derzeit keine Verbindung zu dosya.dev. Die Synchronisierung wird automatisch fortgesetzt, sobald wieder eine Verbindung besteht.** melden. Die Zusammenfassung im Infobereich zeigt **Offline**, wenn alle Paare getrennt sind, sonst **N offline**, wenn nur einige betroffen sind.

## Schritte

1. Notieren Sie den Paarnamen, den aktuellen Status **Offline** und den letzten Eintrag unter **Aktivität**.
2. Prüfen Sie den Internetzugang. Firewall, VPN, Anmeldeportal oder Proxy dürfen dosya nicht blockieren.
3. Stellen Sie die Desktop-Verbindung wieder her. Entfernen Sie das Paar nicht, ändern Sie seine Ordner nicht und duplizieren Sie keine lokale Arbeit.
4. Stellen Sie die Verbindung für dosya wieder her oder wecken Sie das Gerät auf, um sofort eine Synchronisierungsprüfung auszulösen. Warten Sie sonst bis zu 30 Sekunden auf die regelmäßige Verbindungsprüfung.
5. Warten Sie, bis die erfolgreiche Abfrage der Workspace-Region die Synchronisierung in den normalen Scan- und Abfragezyklus zurückführt.
6. Prüfen Sie, ob eine bekannte ausstehende Änderung die andere Seite erreicht und der Paarstatus wieder normal ist. Der frühere Verbindungsverlust bleibt unter **Aktivität** im Verlauf erhalten.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Beispiel für „Den Offline-Status der Desktop-Synchronisierung verstehen“: geprüfte Ansicht Sync Activity mit Übertragungs- und Verbindungsstatus." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Beispiel für „Den Offline-Status der Desktop-Synchronisierung verstehen“: geprüfte Ansicht Sync Activity mit Übertragungs- und Verbindungsstatus. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Aktivitätseintrag für diesen Übergang lautet **Lost the connection to dosya.dev - sync will resume by itself when it is back**. Vor **Synchronisiert** kann das Paar zunächst ruhen oder synchronisieren. Es muss nicht direkt von Offline zu **Synchronisiert** wechseln.

## Erwartetes Ergebnis

Das bestehende Paar verbindet sich erneut und verarbeitet wartende oder neu erkannte Arbeit. Die Ordnerzuordnung bleibt bestehen. Eine bekannte ausstehende Änderung liefert den abschließenden Nachweis.

Ein manuell pausiertes, durch Anfragelimits begrenztes, durch Berechtigungen blockiertes oder bestätigungspflichtiges Paar behält diesen Zustand statt Offline. Beheben Sie den angezeigten Zustand, wenn die Verbindung bereits funktioniert.

## Weitere Anleitungen

- [Synchronisierung prüfen](/desktop/sync-issues)
- [Modus wählen](/desktop/sync-modes)

