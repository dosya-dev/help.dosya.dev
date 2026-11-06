---
{
  "articleId": "hc-mobile-push-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Ausbleibende mobile Push-Benachrichtigungen beheben",
  "summary": "Prüfen Sie bei mobilen Push-Problemen den Dosya-Kanal, die Systemberechtigung, die Registrierung des echten Geräts, das aktuelle Konto und den unterstützten Benachrichtigungspfad.",
  "category": "account",
  "articleSlug": "mobile-push-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx, apps/mobile/app.config.ts, apps/api/src/lib/notifications/push.ts, apps/api/src/lib/notifications/notify.ts und Push-Tests geprüft. Kein echtes Gerät registriert und keine produktive Nachricht zugestellt.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobile Push-Probleme beheben",
    "Mobile Aktivität und Benachrichtigungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc897c2a6d045ac68333d2aa79c94735da9ee0749b7ee98269a77f2793b923bb"
}
---
Push-Zustellung durchläuft unabhängige Prüfungen: geeignetes Ereignis, Kontoeinstellungen, serverseitige Abfrage des Push-Abonnements, gültiges Expo-Token, Expo-Übertragung und Anzeigeregeln des Betriebssystems.

<figure class="help-screenshot"><a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp" alt="Mobile Push-Prüfung: In-app-Zustellung, Push-Einstellung, Systemberechtigung, Token-Registrierung und Pfadzuordnung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Unterscheiden Sie die Erstellung des Posteingangseintrags von der Anzeige auf dem Gerät, um die gestörte Push-Stufe zu finden. <a href="/screenshots/mobile-push-troubleshoot-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die Konto-E-Mail unter **Einstellungen** und öffnen Sie **Mitteilungen**. Die Push-Registrierung gehört zu diesem Konto und dieser Installation.
2. Prüfen Sie **In der App** gesondert. Das Ausschalten blendet Posteingangseinträge aus. Die Zustellplanung kann weiterhin aktive E-Mail- oder Push-Kanäle nutzen. Die aktuelle mobile Warnung stellt den Zusammenhang zu weitgehend dar.
3. Schalten Sie **Push-Benachrichtigungen** aus. Warten Sie die Schalteranfrage ab und aktivieren Sie den Schalter erneut. Die Aktivierung speichert den Kanal und fordert vor der Expo-Token-Registrierung ausdrücklich die Systemberechtigung an.
4. Erlauben Sie Benachrichtigungen auf Nachfrage. Ist keine Abfrage möglich, öffnen Sie die iOS-/Android-Einstellungen für dosya.dev und aktivieren Sie dort Hinweise.
5. Testen Sie auf einem echten Telefon mit einem unbedenklichen Ereignis aus einer aktiven Gruppe. Simulatoren melden **Push nur auf echtem Gerät möglich.**
6. Öffnen Sie den Posteingang auch ohne Banner. Ein Eintrag belegt die Erstellung der Nachricht. Mobile Push-Zustellung kann trotzdem bei Abonnementabfrage, Token-Prüfung, Expo-Zustellung oder Systemanzeige scheitern.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite als Referenz für die Push-Fehlerbehebung auf echten Geräten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Store- und direkte Builds benötigen eine funktionierende Push-Konfiguration ihrer Plattform zur Registrierung. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Bei der Anmeldung registriert Dosya das Gerät mit einer einmaligen Abfrage. Nach dem geräteweiten Abfrageversuch wird das Gerät bei späteren Starts nur bei bereits erteilter Berechtigung ohne weitere Abfrage registriert. Fehlt der Release-Version die EAS-Konfiguration, erscheint **Push ist für diesen Build nicht eingerichtet (keine EAS-Projekt-ID).** Unter Android erstellt die App den Kanal **Benachrichtigungen** mit hoher Wichtigkeit. Sie können ihn in den Systemeinstellungen weiterhin stummschalten.

Push im Vordergrund fordert Banner, Listeneintrag und Ton an, setzt aber kein Kennzeichen am App-Symbol. Das Antippen beim Kaltstart wird bis zur Wiederherstellung der Sitzung vorgemerkt. Ein reiner Webpfad öffnet den Posteingang statt einer fehlenden mobilen Seite.

## Erwartetes Ergebnis

Das geeignete Ereignis erscheint im Kontoposteingang und, soweit die Systemregeln es erlauben, als Gerätebenachrichtigung. Beim Antippen öffnet sich eine unterstützte mobile Ressource oder ersatzweise der Posteingang.

## Fehlerbehebung

**Push ist aktiv, die Berechtigung fehlt aber.** Die Einstellungen werden vor der Geräteregistrierung gespeichert. Ändern Sie die Systemberechtigung und schalten Sie Push zur Token-Registrierung erneut aus und ein.

**Push endet nach einem Kontowechsel.** Die Abmeldung entfernt die Registrierung nach Möglichkeit, solange Zugangsdaten bestehen. Die Anmeldung ordnet das Token neu zu. Prüfen Sie das neue Konto. Wiederholen Sie die Registrierung, falls das Gerät dabei offline war.

**Der Posteingang enthält das Ereignis, aber kein Gerät erhält es.** Der Server liest aktive iOS-/Android-Push-Abonnements, ignoriert Token außerhalb des von Expo akzeptierten Formats und sendet den Rest über Expo. Registrieren Sie zuerst das Gerät erneut. Der Support kann dann zwischen fehlender Abonnementabfrage und Expo-Übertragungsfehler unterscheiden.

**Nur manche Themen kommen an.** Prüfen Sie **Benachrichtigungsthemen**. Eine stummgeschaltete Gruppe blockiert optionale Ereignisse. Verpflichtende E-Mails verhalten sich anders und belegen keine zu erwartende Push-Zustellung.

## Weitere Anleitungen

- [Push-Berechtigung im Betriebssystem prüfen](/account/mobile-permissions)
- [Umfassende Benachrichtigungsprüfung durchführen](/troubleshooting/notifications)
