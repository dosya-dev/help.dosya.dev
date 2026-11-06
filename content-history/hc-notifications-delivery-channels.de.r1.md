---
{
  "articleId": "hc-notifications-delivery-channels",
  "locale": "de",
  "revision": 1,
  "title": "Zustellungskanäle für Benachrichtigungen wählen",
  "summary": "Stellen Sie In-App, E-Mail und Push getrennt ein. Prüfen Sie die Geltung für Konto und Gerät und vermeiden Sie, sämtliche Zustellungswege abzuschalten.",
  "category": "account",
  "articleSlug": "notifications-delivery-channels",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal im Quelltext anhand von apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/groups.ts, apps/mobile/src/notifications/push.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts und Tests der Zustellungsprüfung verifiziert. Produktive Zustellung wurde nicht erprobt.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "Benachrichtigungs-Zustellungskanäle",
    "Einstellungen zur Benachrichtigungszustellung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "c349c355d196b572c4d862da583ed06119bbf9e2fa0c200b09f81c2faf3bbda7"
}
---
Dosya bietet drei Zustellungskanäle pro Konto: **In-App**, **E-Mail** und mobil **Push-Benachrichtigungen** (im Web **Browser-Push**). Jeder Kanal hat einen eigenen Hauptschalter.

<figure class="help-screenshot"><a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp" alt="Zustellungsübersicht für In-app, Email, mobiles Push, Browser-Push und gesonderte Berechtigungsebenen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stellen Sie zuerst die Kontokanäle ein. Erteilen Sie danach die Geräte- oder Browserberechtigung für Push. <a href="/screenshots/notifications-delivery-channels-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Benachrichtigungseinstellungen und warten Sie auf die aktuellen Serverwerte.
2. Steuern Sie mit **In-App** die Sichtbarkeit im Posteingang. Mobil erscheint derzeit die Warnung **Wenn In-App deaktiviert ist, werden keine Benachrichtigungen zugestellt, auch nicht per E-Mail oder Push.** Der Code setzt dies enger um: E-Mail und Push werden unabhängig geplant. Sie können weiter zugestellt werden, wenn ihre eigenen Schalter und die Gruppe dies erlauben.
3. Stellen Sie **E-Mail** für Nachrichten an die Konto-E-Mail ein. Verpflichtende E-Mails können den Schalter umgehen.
4. Stellen Sie mobil **Push-Benachrichtigungen** ein. Der Kontowert gilt für die Zustellungslogik. Beim Aktivieren wird nach Erteilung der Betriebssystemberechtigung auch dieses Gerät registriert. Im Web nutzen Sie **Browser-Push** und **Browser-Benachrichtigungen aktivieren** für das Push-Abonnement dieses Browsers.
5. Laden Sie die Seite/Ansicht neu. Prüfen Sie vor einem Ereignistest, ob die Schalter ihre Serverwerte behalten.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profil als Referenz für In-app-, Email- und Push-Kanaleinstellungen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Hauptschalter gelten für das Konto, auch wenn die Push-Berechtigung zu einem Gerät oder Browser gehört. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ohne gespeicherte Auswahl sind die Kanäle standardmäßig aktiv. Ereignisgruppen haben eigene Kanalvorgaben: alle sind für In-App aktiv, nur ausgewählte per E-Mail oder Push. Eine gespeicherte Gruppenwahl ersetzt die Vorgaben, außer bei verpflichtenden Einträgen und den zwei ausdrücklich zu aktivierenden Dateioptionen.

Push-Einstellungen ersetzen keine Betriebssystem-/Browserberechtigung. Beim Deaktivieren auf dem Mobilgerät wird versucht, dieses Gerät abzumelden. Ist der Kontokanal wieder aktiv, kann ein anderes registriertes Gerät weiterhin Push empfangen.

## Erwartetes Ergebnis

Neue optionale Benachrichtigungen nutzen nur aktive Kanalkombinationen, die ihre Ereignisgruppe erlaubt. Posteingang, E-Mail und Geräte-/Browserhinweis können sich daher unterscheiden, ohne dass Cloud-Dateien doppelt vorhanden sind oder fehlen.

## Fehlerbehebung

**Der Posteingang stoppt, E-Mail oder Push laufen weiter.** Das entspricht dem Serververhalten trotz anderslautender mobiler Warnung. Aktivieren Sie **In-App** erneut, damit zulässige Einträge wieder sichtbar sind.

**Die Browserberechtigung wurde verweigert.** Im Web: **Berechtigung verweigert** und **Erlauben Sie Benachrichtigungen in Ihren Browser-Einstellungen.** Nicht unterstützte Browser zeigen **Nicht unterstützt** und **Dieser Browser kann keine Web-Push-Nachrichten empfangen.**

**Mobiles Push ist aktiv, bleibt aber stumm.** Prüfen Sie die Betriebssystemberechtigung und die Registrierung auf einem physischen Gerät. Der gespeicherte Kontokanal allein erzeugt kein Plattform-Token.

## Weitere Anleitungen

- [Zustellungskanäle des Kontos wählen](/account/notification-preferences)
- [Sicherheitsbenachrichtigungen prüfen](/account/security-notifications)
