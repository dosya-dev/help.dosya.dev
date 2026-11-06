---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Benachrichtigungen gezielt aktivieren",
  "summary": "Aktivieren Sie mobile Push-Benachrichtigungen für das gewünschte Konto auf einem echten Gerät. Prüfen Sie App- und Systemeinstellungen. Testen Sie die Zustellung, ohne andere Kanäle zu ändern.",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/push.ts, apps/mobile/src/notifications/remote.ts, apps/mobile/app/_layout.tsx und Push-Tests geprüft. Weder Systemabfrage noch produktive Push-Nachricht ausgelöst.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobile Benachrichtigungen gezielt aktivieren",
    "Einrichtung und Berechtigungen auf Mobilgeräten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
Mobile Benachrichtigungen benötigen zwei unabhängige Freigaben: den Dosya-Kontokanal **Push-Benachrichtigungen** und die Benachrichtigungsberechtigung von iOS oder Android für diese installierte App.

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="Mobile Benachrichtigungseinrichtung vom Kontokanal über die Systemberechtigung bis zum kontrollierten Zustelltest." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Push funktioniert nur, wenn Kontoeinstellung, Geräteregistrierung und Benachrichtigungsregeln des Betriebssystems zusammenpassen. <a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Einstellungen** die Konto-E-Mail. Wählen Sie dann unter **App-Einstellungen** den Eintrag **Mitteilungen**.
2. Warten Sie, bis die Ansicht **Benachrichtigungseinstellungen** geladen ist. Beachten Sie unter **Zustellung** den aktuellen Hinweis: **Wenn In-App deaktiviert ist, werden keine Benachrichtigungen zugestellt, auch nicht per E-Mail oder Push.** Tatsächlich prüft der Server E-Mail und Push unabhängig. Der Schalter blendet Posteingangseinträge aus und deaktiviert nur die Zustellung in der App.
3. Aktivieren Sie **Push-Benachrichtigungen**. Dosya speichert zuerst den Kontokanal, fordert dann die Systemberechtigung an und registriert das Expo-Token dieses echten Geräts im aktuellen Konto.
4. Erlauben Sie Benachrichtigungen in der Systemabfrage. Regeln Sie Banner, Ton, Sperrbildschirm und Fokusverhalten in den Systemeinstellungen. Dosya kann diese Auswahl nicht übergehen.
5. Lassen Sie unter **Benachrichtigungsthemen** nur die gewünschten Ereignisgruppen aktiv. Nutzen Sie nach Möglichkeit ein unbedenkliches Ereignis eines anderen Testmitglieds. Beobachten Sie die Glocke und den Gerätehinweis.

Die Einstellung hängt weder vom Tarif noch von der Workspace-Rolle ab. Sie gilt kontoweit. Beim Öffnen verlinkter Dateien oder Teamseiten wird weiterhin die Workspace-Mitgliedschaft geprüft. Simulatoren können keine Push-Benachrichtigungen empfangen und melden **Push nur auf echtem Gerät möglich.** Fehlt dem Build die EAS-Projektkennung, erscheint **Push ist für diesen Build nicht eingerichtet (keine EAS-Projekt-ID).**

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite als Referenz für Push-Berechtigung und Registrierung des Geräts." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobile Push-Benachrichtigungen vom Server benötigen eine unterstützte Installation auf einem echten Gerät. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ist Dosya im Vordergrund, fordert eine Push-Benachrichtigung vom Server beim Betriebssystem ein Banner, einen Listeneintrag und einen Ton an, ohne ein Kennzeichen am App-Symbol zu setzen. Android nutzt den Kanal **Benachrichtigungen** mit hoher Wichtigkeit. Fokusmodi, App-Toneinstellungen, Batteriesteuerung oder eine verweigerte Systemberechtigung können die Anzeige weiterhin unterdrücken.

## Erwartetes Ergebnis

Der Push-Schalter bleibt nach erneutem Laden der Einstellungen aktiv. Das echte Gerät ist im aktuellen Konto registriert. Ein geeignetes Ereignis kann im Posteingang und als Systembenachrichtigung erscheinen.

## Fehlerbehebung

**Aktivieren Sie Benachrichtigungen für dosya.dev in den Einstellungen.** Die Kontoeinstellung kann schon gespeichert sein, obwohl die Systemberechtigung fehlt. Erlauben Sie Dosya-Benachrichtigungen in den Geräteeinstellungen, kehren Sie zur App zurück und schalten Sie **Push-Benachrichtigungen** zur Neuregistrierung aus und wieder ein.

**Keine Abfrage erscheint.** Sie gilt je Installation. Erlaubt das System keine weitere Abfrage, ändern Sie die Berechtigung in den Geräteeinstellungen. Die automatische Registrierung bei der Anmeldung fragt nur einmal und unterbricht Sie nicht wiederholt.

**Ein anderes Konto erhält Push für dieses Telefon.** Die Anmeldung ordnet ein vorhandenes Token dem aktuellen Konto zu. Beim ausdrücklichen Abmelden wird die Registrierung nach Möglichkeit vor dem Löschen der Token entfernt. Melden Sie sich ab und erneut an. Prüfen Sie bei veralteter Zuordnung die Kontokarte.

## Weitere Anleitungen

- [Unterstützten App-Vertriebskanal wählen](/account/mobile-install)
- [Benachrichtigungsberechtigung des Telefons verwalten](/account/mobile-permissions)
