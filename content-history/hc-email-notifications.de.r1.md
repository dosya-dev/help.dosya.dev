---
{
  "articleId": "hc-email-notifications",
  "locale": "de",
  "revision": 1,
  "title": "E-Mail-Benachrichtigungen verwalten",
  "summary": "Legen Sie E-Mail-Kanal und Ereignisgruppen fest. Erfahren Sie, welche Mitteilungen immer gesendet werden und wie Sie die Zustellung ohne vertrauliche Datei- oder Zugangsdaten prüfen.",
  "category": "account",
  "articleSlug": "email-notifications",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Geprüft am 2026-10-14 anhand von apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/notify.ts und apps/api/src/lib/email/notification-template.ts. Es wurden keine E-Mails ausgelöst, keine Kontoeinstellungen geändert und keine Produktionsdienste kontaktiert.",
  "related": [
    "hc-notification-preferences",
    "hc-profile-settings"
  ],
  "keywords": [
    "E-Mail-Benachrichtigungen",
    "Benachrichtigung per E-Mail",
    "fehlende Benachrichtigung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a42760394571bcb8c0b345504e682404402cd244484b1aad00be651d3b1d537"
}
---
Dosya sendet Benachrichtigungen an die E-Mail-Adresse des angemeldeten Kontos. Ob eine E-Mail gesendet wird, hängt von den unterstützten Kanälen des Ereignisses, dessen Gruppeneinstellung und dem Hauptschalter **E-Mail** ab. Die Zustellung ist nicht garantiert. Maßgeblich für aktuelle Kontoaktivitäten und Zugriffe bleibt der Posteingang in der App.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/email-notifications-workflow-map-2026-10-14.webp" alt="E-Mail-Benachrichtigungen prüfen: Kontoadresse, unterstützte Kanäle und Ereignisse sowie Eingang im Postfach." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst die Kontoadresse und stimmen Sie dann E-Mail-Kanal und Ereignisgruppe ab, bevor Sie die Zustellung testen. <a class="workflow-map-full" href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/email-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/email-notifications-workflow-map-2026-10-14-dark.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Welche Ereignisse E-Mails auslösen können

Bei einem neuen Konto ohne gespeicherte Abweichungen von den Standardeinstellungen sind E-Mails für **Security and sign-in**, **Account**, **Team and permissions**, **Billing and storage**, **File requests**, **Sync and backup**, **Support and legal** und **System** aktiviert. Für **File activity**, **Share links**, **Comments**, **Imports and transfers**, **Integrations and API** und **Product updates** sind sie deaktiviert. Es gilt weiterhin der Ereigniskatalog: Das Aktivieren einer Gruppe ermöglicht keine E-Mail für ein Ereignis ohne E-Mail-Version.

Jeder Schalter wird einzeln gespeichert. Es gibt keine Test-E-Mail-Schaltfläche. Ändern Sie die Einstellung einer Gruppe gezielt, wird eine abweichende Kontoeinstellung gespeichert. Die Zeile **E-Mail** bleibt ein separater Hauptschalter.

Einige Mitteilungen zu Sicherheit, Konto, Abrechnung, Rechtsfragen und zum Dienst sind verpflichtend. Sie werden unabhängig von Gruppeneinstellung und E-Mail-Hauptschalter gesendet. Die Fußzeile erklärt dies und enthält keinen Abmeldelink. Gewöhnliche Benachrichtigungen enthalten einen Link zu den Dosya-Einstellungen, wenn ein Ziel zum Abbestellen verfügbar ist.

## Schritte

1. Öffnen Sie **Profil** und prüfen Sie die angezeigte Konto-E-Mail-Adresse. Ist sie falsch, korrigieren Sie zuerst die Kontoidentität.
2. Öffnen Sie **Profil → Mitteilungen** und aktivieren Sie **E-Mail** unter **Zustellungskanäle**.
3. Aktivieren Sie die Gruppe des benötigten Ereignisses. Lesen Sie die Hinweise auf immer aktive Mitteilungen neben der Gruppe.
4. Lösen Sie einmal ein unterstütztes Ereignis mit geringem Risiko aus. Verwenden Sie in Testkommentaren oder -anfragen keine vertraulichen Dateinamen oder persönlichen Angaben.
5. Prüfen Sie Posteingang, Spam, Filterregeln, Quarantäne und Weiterleitungsziele der Kontoadresse.
6. Gleichen Sie Betreff und Aktion mit dem Dosya-Ereignis ab. Öffnen Sie bei Berechtigungen, Abrechnung oder freigegebenen Dateien die Web-App direkt.
7. Laden Sie die Benachrichtigungseinstellungen neu und prüfen Sie, ob Kanal und Gruppe gespeichert sind.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identitätsangaben im Profil zur Prüfung der Zieladresse für Dosya-Konto-E-Mails." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Profiladresse bestimmt das Postfach für Kontobenachrichtigungen aus dem Ereigniskatalog. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Wenn E-Mails nicht ankommen

Springt der E-Mail-Schalter sofort zurück, zeigt Dosya **Nicht gespeichert.** und „Ihre Einstellung zum Zustellungskanal ließ sich nicht speichern.“ an. Stellen Sie die Verbindung wieder her und versuchen Sie es erneut. Bleibt die Einstellung gespeichert, prüfen Sie, ob das Ereignis E-Mail unterstützt, seine Gruppe aktiviert ist und Filter die Nachricht umgeleitet haben. Ein Eintrag in der App belegt nicht, dass auch der unabhängige E-Mail-Versand gelang.

Leiten Sie vertrauliche Benachrichtigungen nicht anstelle einer Dosya-Freigabe weiter. Der Zustand einer Datei oder Rolle, eines Links oder der Abrechnung kann sich nach dem Versand ändern.

## Erwartetes Ergebnis

Die Auswahl für E-Mail und Ereignisgruppe bleibt nach dem Neuladen erhalten. Ein gezielt ausgelöstes, unterstütztes Ereignis trifft im Kontopostfach ein. Inhalt und Aktion passen zur zugehörigen Dosya-Aktivität. Verpflichtende Mitteilungen bleiben auch bei deaktivierten optionalen E-Mails zustellbar.

## Weitere Anleitungen

- [Benachrichtigungseinstellungen festlegen](/account/notification-preferences)
- [Dosya-Benachrichtigungseingang öffnen](/account/notifications-open-inbox)
- [Profileinstellungen ändern](/account/profile-settings)
