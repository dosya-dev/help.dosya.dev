---
{
  "articleId": "hc-notifications-recover-browser-permission",
  "locale": "de",
  "revision": 1,
  "title": "Browser-Push nach verweigerter Berechtigung wiederherstellen",
  "summary": "Stellen Sie Dosya-Browser-Push nach einer Ablehnung wieder her: Websiteberechtigung ändern, Browser neu registrieren und beide Zustellungsschalter prüfen.",
  "category": "account",
  "articleSlug": "notifications-recover-browser-permission",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/lib/web-push.ts, apps/web/src/pages/profile/notifications.tsx und apps/api/src/pages/api/notifications/push/subscribe.ts geprüft. Die Zustellung in der Produktion wurde nicht getestet.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Browserberechtigung für Benachrichtigungen wiederherstellen",
    "Benachrichtigungszustellung prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb67d7cbed329742ea875b1d6c88b65edf359a9bf5542d1c1b1ab44732f7bc26"
}
---
Browser-Push benötigt gleichzeitig drei Dinge: Unterstützung für Service Worker und PushManager, die Berechtigung für die Dosya-Website und Dosyas Zustellungskanal **Browser-Push**. Eine frühere Ablehnung blockiert die Berechtigungsanfrage, bevor Dosya ein Push-Abonnement erstellen kann.

<figure class="help-screenshot"><a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp" alt="Browser-Push wiederherstellen: Berechtigung für app.dosya.dev auf „Allow“ setzen und Dosya-Aktivierungsbestätigung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Websiteberechtigung, den Browser-Push-Kanal, die Aktivierungsschaltfläche und die anschließende Bestätigung. <a href="/screenshots/notifications-recover-browser-permission-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Ändern Sie in den Website-Einstellungen des Browsers für app.dosya.dev **Notifications** von **Block** auf **Allow**. Die Bezeichnungen variieren. Nutzen Sie die Berechtigung dieser Website, keine systemweite Einstellung für alle Websites.
2. Laden Sie Dosya neu. Öffnen Sie **Profil → Mitteilungen** und lassen Sie **Browser-Push** unter **Zustellungskanäle** eingeschaltet.
3. Wählen Sie **Browser-Benachrichtigungen aktivieren**. Bei Erfolg erscheint **Browser-Benachrichtigungen aktiviert**.
4. Zeigt Dosya **Berechtigung verweigert — Erlauben Sie Benachrichtigungen in Ihren Browser-Einstellungen.**, prüfen Sie die Website-Regel erneut und laden Sie neu. **Nicht unterstützt — Dieser Browser kann keine Web-Push-Nachrichten empfangen.** bedeutet, dass nötige APIs fehlen. Nutzen Sie stattdessen E-Mail oder In-App-Zustellung.
5. Lösen Sie ein harmloses Push-Ereignis aus dem Benachrichtigungskatalog aus. Halten Sie während des Tests den Tab und die Benachrichtigungseinstellungen des Betriebssystems bereit.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilnavigation zum Benachrichtigungsbereich nach Änderung der Websiteberechtigung im Browser." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie die Benachrichtigungseinstellungen im angemeldeten Profil. Registrieren Sie nach dem Neuladen der Website den Browser erneut. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Der Dosya-Kanalschalter behebt keine Browserablehnung. Umgekehrt aktiviert die Websitefreigabe keinen zuvor ausgeschalteten Dosya-Kanal. Erneutes Aktivieren erstellt oder erneuert das Push-Abonnement im Browser für das angemeldete Konto. Ein Endpunkt eines anderen Kontos wird abgelehnt.

## Erwartetes Ergebnis

Die Websiteberechtigung steht auf **Allow**, **Browser-Push** bleibt aktiv und die Aktivierung über **Browser-Benachrichtigungen aktivieren** gelingt ohne Fehler. Ein späteres geeignetes Push-Ereignis kann den Browser erreichen. Die Zustellung ist nicht garantiert. Unterdrückt das Betriebssystem den Hinweis, prüfen Sie das Ereignis im Dosya-Benachrichtigungseingang.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [Benachrichtigungsprobleme beheben](/troubleshooting/notifications)
