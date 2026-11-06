---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "de",
  "revision": 1,
  "title": "Fotozugriff für mobile Sicherungen erlauben",
  "summary": "Erlauben Sie vollständigen oder ausgewählten Mediathekzugriff für mobile Sicherungen. Prüfen Sie den Umfang und aktualisieren Sie die Dosya-Ansicht nach Änderungen im Betriebssystem.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx und Berechtigungs-/Scannertests geprüft. Keine Gerätemediathek oder produktive Sicherung geöffnet.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobilen Fotozugriff erlauben",
    "Mobile Einrichtung und Berechtigungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
Die Fotoberechtigung bestimmt, welche lokalen Fotos und Videos Dosya zur Sicherung finden kann. Zugriff allein lädt nichts hoch. Erst der Sicherungslauf und die Zieleinstellungen bestimmen, was das Gerät verlässt.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Berechtigungen für die Fotomediathek: Vollzugriff, begrenzte Auswahl, Ablehnung und aktualisierte Ansicht Backup." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Berechtigung bestimmt die für Dosya durchsuchbaren lokalen Medien. Sie allein startet keinen Upload. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie bei der Ersteinrichtung **Fotosicherung aktivieren** und wählen Sie **Fortfahren**. Erst dadurch öffnet sich der eigentliche iOS-/Android-Berechtigungsdialog. Die bloße Anzeige der Erklärung fordert keinen Fotozugriff an.
2. Wählen Sie Vollzugriff, wenn alle geeigneten Fotos und Videos berücksichtigt werden sollen. Wählen Sie ausgewählten/begrenzten Zugriff, wenn Dosya nur von Hand gewählte Medien sehen soll.
3. Schließen Sie die Sicherungseinrichtung ab oder öffnen Sie später den Tab **Sicherung**. Bei Ablehnung erscheint **Fotozugriff erlauben** samt Hinweis, dass Originale in voller Auflösung die Berechtigung erfordern.
4. Zeigt die Sicherungsseite **Eingeschränkter Fotozugriff**, öffnen Sie darüber die Geräteeinstellungen. Erweitern oder ersetzen Sie dort die erlaubte Auswahl.
5. Kehren Sie zu **Sicherung** zurück. Bei jedem Aufrufen prüft die Ansicht den erteilten und den begrenzten Zugriff erneut. Danach berechnet sie die Medienanzahl der Mediathek für die aktuellen Foto-/Video-, Ordner- und Datumsfilter neu.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Verfügbarkeit als Referenz für iOS- und Android-Fotomediathekberechtigungen zur Sicherung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Beide unterstützten mobilen Plattformen können vollständigen oder ausgewählten Medienzugriff gewähren. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Aktuelle iOS-Versionen nennen den Teilzugriff **Limited**, Android 14 **Select photos**. Das Mediathekmodul vereinheitlicht beides als begrenzten Zugriff. Ein Scan fordert je **100 Medien** an, neueste zuerst. Er liest IDs und Metadaten vor den Bytes. Unerreichbare iCloud-/begrenzte Einträge werden als unlesbar übersprungen und können später erneut geprüft werden.

Zugriffsänderungen löschen nichts im Cloud-Speicher. Der Entzug der Berechtigung stoppt künftige Scans und kann Gesamtzahlen zur Sicherungsabdeckung unlesbar machen. Hochgeladene Originale bleiben im Ziel-Workspace, sofern Sie sie dort nicht löschen.

## Erwartetes Ergebnis

Die Sicherungsansicht zeigt **Fotozugriff erlauben** nicht mehr. Mit Vollzugriff kann sie die gesamte erlaubte Mediathek zählen. Begrenzter Zugriff bleibt nutzbar, zeigt aber **Es werden nur ausgewählte Fotos gesichert. Tippen Sie in den Einstellungen auf „Vollzugriff“.**

## Fehlerbehebung

**Der Systemdialog erscheint nicht erneut.** iOS und Android zeigen ihn eventuell nur einmal. Öffnen Sie die Geräteeinstellungen für dosya.dev und ändern Sie dort Photos/Photos and videos.

**Einige erlaubte Medien scheitern weiter.** Ein iCloud-Original wird eventuell nicht heruntergeladen, eine lokale URI ist unlesbar oder eine Datei meldet null Bytes. Android wartet **1,5 Sekunden** und prüft Medien mit null Bytes einmal erneut. Ungeklärte Einträge bleiben für spätere Läufe.

**Nach erteilter Berechtigung ist nichts ausgewählt.** Prüfen Sie **Auswahl für die Sicherung**. Ein einschließender Ordnerfilter ohne Ordner ist eine gültige leere Auswahl. Mindestens ein Ordner ist nötig, damit ein Lauf Medien findet.

## Weitere Anleitungen

- [Build mit Fotosicherung installieren](/account/mobile-install)
- [Alle mobilen Berechtigungen vergleichen](/account/mobile-permissions)
