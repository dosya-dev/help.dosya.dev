---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Berechtigungen nach einem Systemupdate prüfen",
  "summary": "Prüfen Sie nach einem mobilen Update Foto- und Mitteilungsberechtigungen erneut. Aktualisieren Sie betroffene Ansichten und unterscheiden Sie Systemablehnung von Dosya-Einstellungen.",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/app/_layout.tsx und Berechtigungstests geprüft. Keine Geräteeinstellungen und keinen produktiven Zustand geändert.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile Berechtigungen nach Update prüfen",
    "Mobile Einrichtung und Berechtigungsdetails",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
Ein App- oder Systemupdate gewährt nicht automatisch neuen Zugriff. Prüfen Sie die Ansicht der betroffenen Funktion und die Geräteeinstellungen, wenn sich Sicherung oder Push nach einem Update ändern.

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="Mobile Berechtigungsprüfung nach Update für Fotozugriff, Mitteilungszustellung und Android-Vertriebskanal." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie jede Funktion erneut, damit Dosya den Systemzustand nach einem Update neu einliest. <a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in Dosya **Einstellungen** und notieren Sie die **Version** unten. Direkte Android-Builds können auch **Version X ist verfügbar** zeigen. Store-Builds nutzen den Store-Updater.
2. Öffnen Sie **Sicherung**. Bei jedem Aufrufen liest die Ansicht die Fotoberechtigung neu. **Fotozugriff erlauben** bedeutet, dass keine nutzbare Berechtigung vorliegt, **Eingeschränkter Fotozugriff** nur ausgewählte durchsuchbare Medien.
3. Tippen Sie bei Bedarf auf die passende Hinweiszeile. Begrenzter Zugriff öffnet die Systemeinstellungen. Die erste Anfrage wird über Dosyas Erklärung gestartet.
4. Kehren Sie zur **Sicherung** zurück und warten Sie auf neue Zahlen zur Sicherungsabdeckung. Der Entzug der Berechtigung kann die Medienanzahl der Mediathek verbergen, ohne Cloud-Kopien zu löschen.
5. Prüfen Sie unter **Einstellungen → Mitteilungen** die Schalter **In der App** und **Push-Benachrichtigungen**. Prüfen Sie auch die Systemberechtigung und unter Android den Kanal **Benachrichtigungen**.
6. Schalten Sie Push nur zur Reparatur der Registrierung aus und wieder ein. Das meldet das aktuelle Gerät nach Möglichkeit ab und wieder an. Die Systemabfrage erscheint nur, wenn sie noch erlaubt ist.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Verfügbarkeitsseite zur Prüfung installierter Plattform und Updatekanal." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zur Wiederherstellung der Berechtigung prüfen Sie zuerst den installierten unterstützten Build. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Fotozugriff kann vollständig, begrenzt/ausgewählt oder abgelehnt sein. Die Push-Berechtigung gilt geräteweit, Dosyas Zustellungskanal gilt für das angemeldete Konto. Eine Neuinstallation setzt lokale Abfragen und Konfiguration zurück, kann aber auch Tokens, Cache, ausstehende Uploads und Sicherungseinstellungen vom Telefon entfernen.

## Erwartetes Ergebnis

Die Sicherung zeigt den aktuellen Umfang des Fotozugriffs korrekt. Push berücksichtigt den Kontoschalter und die Systemberechtigung. Bestehende Cloud-Dateien und frühere Mitteilungen bleiben bei dieser Prüfung unverändert.

## Fehlerbehebung

**Nach Rückkehr aus Einstellungen ist der Fotostatus alt.** Verlassen Sie den Tab **Sicherung** und öffnen Sie ihn zum Neuladen der Daten erneut. Meldet das System weiter begrenzten Zugriff, ergänzen Sie dort Fotos oder wählen Sie Vollzugriff.

**Push bleibt stumm.** Testen Sie zuerst den Posteingang. Existiert die Zeile, prüfen Sie Fokusmodus, Meldung/Ton, Android-Kanalpriorität, physisches Gerät und Registrierung. Fehlt sie, prüfen Sie **In der App** und die Ereignisgruppe.

**Das Update stammt aus einem anderen Android-Kanal.** Play- und direkte Builds haben inkompatible Signaturen. Installieren Sie keinen Build über den anderen. Wechseln Sie erst nach Abschluss der Uploads und wenn Sie das Zurücksetzen lokaler Daten durch Deinstallation akzeptieren.

## Weitere Anleitungen

- [Aktuelle mobile Veröffentlichung prüfen](/account/mobile-install)
- [Alle Berechtigungen nach Update prüfen](/account/mobile-permissions)
