---
{
  "articleId": "hc-notifications-enable-browser-push",
  "locale": "de",
  "revision": 1,
  "title": "Browser-Push-Benachrichtigungen aktivieren",
  "summary": "Erlauben Sie Browser-Benachrichtigungen, registrieren Sie ein sicheres Push-Abonnement und stimmen Sie Dosyas Kanäle ab. Prüfen Sie verweigerte Berechtigungen oder fehlende Unterstützung.",
  "category": "account",
  "articleSlug": "notifications-enable-browser-push",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Geprüft am 2026-10-14 anhand von apps/web/src/pages/profile/notifications.tsx, apps/web/src/lib/web-push.ts, apps/web/public/sw.js, apps/api/src/pages/api/notifications/push/subscribe.ts, apps/api/src/lib/notifications/push.ts und apps/api/src/lib/notifications/logic.ts. Es wurde keine Browserberechtigung angefragt und kein produktives Push-Abonnement oder dessen Zustellung angelegt.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "Browser-Push-Benachrichtigungen aktivieren",
    "Zustellungseinstellungen für Benachrichtigungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "10d114bf7b91ece70fa4aee9f0aca4787bc9cea11f977077a8c3d4a3b5616030"
}
---
Browser-Push braucht zwei unabhängige Freigaben: Der Browser muss Benachrichtigungen erlauben und Dosya muss ihn dem angemeldeten Konto zuordnen. Die Zustellung erfordert außerdem den Hauptschalter **Browser-Push**, eine passende Ereignisgruppe und einen Katalogeintrag mit Push-Unterstützung.

<figure class="help-screenshot"><a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp" alt="Browser-Push einrichten: Unterstützung und Berechtigung prüfen, Dosya-Abonnement registrieren und Ereignis zustellen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Berechtigung allein reicht nicht. Auch Registrierung und Dosya-Zustellungseinstellungen müssen aktiv bleiben. <a href="/screenshots/notifications-enable-browser-push-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen

Nutzen Sie die angemeldete Web-App in einem Browser mit Unterstützung für Service Worker und **PushManager**. Service Worker benötigen im normalen Browserbetrieb einen sicheren Kontext. Kontotarif und Workspace-Rolle beeinflussen die Registrierung nicht.

Hat der Browser Dosya-Benachrichtigungen bereits blockiert, erscheint die Berechtigungsabfrage möglicherweise nicht erneut. Ändern Sie zuerst die Websiteberechtigung in den Browser-Einstellungen und kehren Sie dann zur Web-App zurück.

## Schritte

1. Öffnen Sie **Profil → Mitteilungen** im gewünschten Browser und Empfängerkonto.
2. Aktivieren Sie unter **Zustellungskanäle** den Schalter **Browser-Push**. Er steuert die Zustellung, erstellt aber kein Browser-Abonnement.
3. Wählen Sie **Browser-Benachrichtigungen aktivieren**.
4. Wählen Sie in der Browserabfrage **Allow**.
5. Warten Sie, bis Dosya den Anwendungsschlüssel abruft, ein für Sie sichtbares Push-Abonnement erstellt und dessen Endpunkt Ihrem Konto zuordnet.
6. Prüfen Sie die Erfolgsmeldung **Browser-Benachrichtigungen aktiviert**.
7. Lassen Sie die benötigte Ereignisgruppe aktiviert. Lösen Sie ein harmloses Ereignis aus, dessen Katalogeintrag Push unterstützt.

Die Registrierung speichert Endpunkt, Verschlüsselungsschlüssel und höchstens die ersten 80 Zeichen des Browser-User-Agents als Gerätenamen. Erneutes Registrieren desselben Endpunkts im selben Konto erneuert dessen Verschlüsselungsschlüssel und hebt einen früheren Widerruf auf. Ein Endpunkt eines anderen Kontos wird abgelehnt und nicht neu zugeordnet.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Kontoidentität zur Prüfung, ob der Browser-Push-Endpunkt für die richtige Person registriert wird." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Push-Endpunkte sind an die Person gebunden. Melden Sie sich daher vor der Berechtigungsfreigabe aus einem falschen Konto ab. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Probleme mit Berechtigung und Zustellung

- **Berechtigung verweigert** mit „Erlauben Sie Benachrichtigungen in Ihren Browser-Einstellungen.“ bedeutet, dass das Ergebnis nicht `granted` war.
- **Nicht unterstützt** mit „Dieser Browser kann keine Web-Push-Nachrichten empfangen.“ bedeutet, dass Service Worker oder PushManager fehlen.
- Ohne konfigurierten öffentlichen Push-Schlüssel meldet der Server **Push not configured**. Die Registrierung kann auch an fehlenden Feldern, einem nicht unterstützten Endpunkt-Host oder einem Endpunkt eines anderen Kontos scheitern.

Dosya sendet Web-Push mit einer Gültigkeitsdauer von 60 Sekunden. Die Zustellung ist nicht garantiert. Die App darf geschlossen sein, doch Push-Dienste oder Offline-Geräte können das kurze Fenster verpassen. Antworten eines Push-Dienstes mit 404 oder 410 widerrufen das gespeicherte Abonnement automatisch. Erneutes Aktivieren erstellt oder erneuert danach die aktive Registrierung.

Wählen Sie eine Betriebssystem-Benachrichtigung, wird sie geschlossen. Das erste vorhandene Dosya-Fenster wird fokussiert und öffnet den Ereignispfad. Andernfalls wird dafür ein neues Fenster geöffnet. Fehlt der Pfad, wird `/notifications` geöffnet.

Das Ausschalten von **Browser-Push** stoppt die zulässige Zustellung. Es entzieht weder die Browserberechtigung noch meldet es den Endpunkt ab. Entfernen Sie die Websiteberechtigung in den Browser-Einstellungen. Sie können sie später erneut erteilen.

## Erwartetes Ergebnis

Der Browser erlaubt Benachrichtigungen, Dosya bestätigt die Registrierung und ein gezielt ausgelöstes, geeignetes Ereignis erzeugt eine Betriebssystem-Mitteilung für dieses Konto. Deren Auswahl öffnet das gespeicherte Ziel oder ersatzweise den Benachrichtigungseingang.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [Ereignisgruppen für Benachrichtigungen wählen](/account/notifications-event-groups)
- [Sicherheitsbenachrichtigungen prüfen](/account/security-notifications)
