---
{
  "articleId": "hc-mobile-permissions",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Foto- und Mitteilungsberechtigungen verwalten",
  "summary": "Wählen Sie vollen, begrenzten oder keinen Fotozugriff und steuern Sie Mitteilungen auf iPhone oder Android, ohne bereits in Dosya gespeicherte Dateien zu ändern.",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/notification-settings.tsx und apps/mobile/src/notifications/push.ts geprüft. Keine Berechtigungsabfrage auf physischer Hardware oder mit produktivem Push-Dienst getestet. Begrenzte Kanalbeschriftungsprüfung am 2026-10-23: apps/mobile/src/notifications/groups.ts:7 nutzt common.label.inApp (In-app) für den Zustellungsschalter des Posteingangs. Keine Aussage zum Zustellverhalten geändert.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "mobile Dosya-Berechtigungen",
    "iPhone-Fotozugriff",
    "ausgewählte Android-Fotos",
    "Berechtigung für Cloud-Fotosicherung",
    "Push-Benachrichtigungseinstellungen"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
Das Betriebssystem bestimmt, ob Dosya Fotos lesen und Mitteilungen darstellen darf. Innerhalb dieses Umfangs gelten Dosyas Sicherungsfilter und Mitteilungseinstellungen. Weder eine Workspace-Rolle noch ein bezahlter Tarif erteilen diese Berechtigungen.

Fotozugriff hat drei wichtige Zustände: Vollzugriff gibt die Mediathek frei, begrenzter Zugriff nur die Auswahl, Ablehnung verhindert einen Scan. iOS nennt Teilzugriff **Limited**. Android 14 zeigt **Select photos** und meldet Dosya denselben begrenzten Zustand.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="Berechtigungsweg mit Fotoumfang, Mitteilungsregistrierung und Rückkehr zu Dosya zur Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie den Zugriffsumfang im Betriebssystem, kehren Sie zur passenden Dosya-Ansicht zurück und prüfen Sie eine sichere Aktion. <a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

### Fotozugriff einstellen

1. Öffnen Sie Dosya und wählen Sie **Sicherung**.
2. Wenn über den Zugriff noch nicht entschieden wurde, starten Sie die Sicherungseinrichtung und lesen **Fotosicherung aktivieren**. **Fortfahren** öffnet die einzige Systemabfrage der Einführung.
3. Wählen Sie Vollzugriff für eine breite Sicherungsabdeckung, ausgewählten/begrenzten Zugriff für einen kleineren Zugriffsumfang im Betriebssystem oder lehnen Sie ab, wenn Dosya die Mediathek nicht lesen soll.
4. Nutzen Sie bei Ablehnung **Einstellungen öffnen** unter **Fotozugriff aus**. iPhone: **Settings → dosya.dev → Photos → Full Access**. Android: **Settings → Apps → dosya.dev → Permissions → Photos and videos**.
5. Kehren Sie zu **Sicherung** zurück. Jedes Mal, wenn Sie diesen Tab aufrufen, prüft Dosya die Berechtigung erneut.
6. Zeigt die Hinweisliste **Eingeschränkter Fotozugriff** und **Es werden nur ausgewählte Fotos gesichert. Tippen Sie in den Einstellungen auf „Vollzugriff“.**, tippen Sie darauf, um den Zugriffsumfang im Betriebssystem zu ändern.
7. Prüfen Sie **Sicherungseinstellungen → Sicherungsauswahl**. Die Fotoberechtigung macht mögliche Sicherungsdateien sichtbar. **Fotos**, **Videos**, **Geräteordner**, **Start ab** und **Große Dateien überspringen** entscheiden weiter über die Warteschlange.

### Mitteilungszugriff einstellen

1. Öffnen Sie in Dosya **Einstellungen → Mitteilungen**.
2. Aktivieren Sie unter **Zustellung** die Option **Push-Benachrichtigungen**. Auf einem echten Telefon fragt Dosya das Betriebssystem, sofern die Abfrage noch erlaubt ist. Danach registriert es das Push-Token des Geräts beim aktiven Konto.
3. Bei **Aktivieren Sie Benachrichtigungen für dosya.dev in den Einstellungen.** öffnen Sie die Systemeinstellungen und erlauben dort Mitteilungen. Darf die App laut System nicht mehr fragen, öffnet der Dosya-Schalter keine weitere Systemabfrage.
4. Stellen Sie **In der App** für die Dosya-Glocke und den Posteingang ein. E-Mail und Push haben eigene Zustellungsschalter und Ereignisgruppenregeln. Beide Kanäle können bei ausgeschaltetem **In der App** weiterlaufen.
5. Aktivieren Sie unter **Benachrichtigungsthemen** die gewünschten benannten Dosya-Ereignisgruppen. Das Ausschalten einer übergeordneten Gruppe deaktiviert auch ihre Unterschalter.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile Plattformkarten für iPhone- und Android-Apps, deren Berechtigungen das jeweilige Betriebssystem verwaltet." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Berechtigungen heißen je Plattform anders. Dosya liest den daraus resultierenden Status: Zugriff erlaubt, begrenzt oder abgelehnt. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Tab **Sicherung** zählt nur Medien, die im vom System erlaubten Umfang sichtbar sind, und grenzt sie durch Dosya-Filter weiter ein. Bei erlaubter Push-Zustellung bleibt **Push-Benachrichtigungen** aktiv und dieses physische Gerät ist beim angemeldeten Konto registriert. Beide Berechtigungen lassen sich ohne vorhandene Cloud-Dateien zu ändern ablehnen.

## Was sich ändert und was bleibt

- Fotozugriff zu entziehen verhindert neue Mediathek-Scans, entfernt aber keine hochgeladenen Workspace-Kopien.
- Begrenzter Zugriff kann Fotos verbergen, obwohl **Fotos** und ihr Geräteordner in den Sicherungseinstellungen aktiv sind.
- Die erste angemeldete Sitzung kann einmal die Mitteilungsberechtigung anfordern. Spätere Sitzungen übernehmen die Entscheidung still, statt bei jedem Start zu fragen.
- Im Simulator wird die Push-Registrierung nicht unterstützt: **Push nur auf echtem Gerät möglich.** Ohne EAS-Projekt-ID meldet ein Build **Push ist für diesen Build nicht eingerichtet (keine EAS-Projekt-ID).**
- Das Ausschalten von **Push-Benachrichtigungen** entfernt das Push-Token des Telefons aus der Serverzustellung, deaktiviert aber keine Ereignisgruppen.
- Die Kontaktberechtigung wird separat in der Kontaktansicht angefordert, nicht während der ersten Einführung zur Fotosicherung.

## Fehlerbehebung

**Die Sicherung meldet weiter fehlenden Fotozugriff.** Öffnen Sie den Dosya-Eintrag in den Systemeinstellungen und prüfen Sie die gespeicherte Änderung. Verlassen Sie **Sicherung** und öffnen Sie den Tab erneut, um die Prüfung auszulösen.

**Nur einige Bilder werden gezählt.** Prüfen Sie **Eingeschränkter Fotozugriff** oder Androids Auswahlmodus bevor Sie die Dosya-Filter ändern. Die App kann vom System zurückgehaltene Medien nicht auflisten.

**Push ist aktiv, aber keine Meldung kommt.** Prüfen Sie Ereignisgruppe, Geräteanmeldung und Systemberechtigung. Die Push-Registrierung erfordert ein physisches Gerät und eine Internetverbindung. **In der App** betrifft Glocke und Posteingang, nicht die Push-Zustellung.

**Das System zeigt keine Abfrage mehr.** Nutzen Sie den manuellen Einstellungsweg. Dosya wiederholt bewusst keine vom System als nicht mehr verfügbar markierte Berechtigungsanfrage.

## Weitere Anleitungen

- [Mobile Fotosicherung einrichten](/files/mobile-photo-backup)
- [Begrenzten Fotozugriff erweitern](/files/mobile-backup-limited-photo-access)
- [Mitteilungseinstellungen wählen](/account/notification-preferences)
