---
{
  "articleId": "hc-notification-preferences",
  "locale": "de",
  "revision": 1,
  "title": "Benachrichtigungseinstellungen festlegen",
  "summary": "Legen Sie Benachrichtigungsgruppen und Zustellungskanäle für Ihr Konto fest. Erkennen Sie verpflichtende Mitteilungen und prüfen Sie, ob jede Schalterstellung für Ihr Konto gespeichert wird.",
  "category": "account",
  "articleSlug": "notification-preferences",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellprüfung am 2026-10-14 anhand von apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/logic.ts und apps/api/src/lib/notifications/query.ts. Geprüft wurden lokale Repository-Quellen. Es wurden keine Einstellungen in der Produktion geändert und keine Benachrichtigungen gesendet.",
  "related": [
    "hc-email-notifications",
    "hc-contact-support"
  ],
  "keywords": [
    "Benachrichtigungseinstellungen",
    "Benachrichtigungen",
    "Kontobenachrichtigungen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "28b37716399e7179e9785f49dcef277857abc5876f0337a4f329685d3e0738ba"
}
---
Benachrichtigungseinstellungen gelten für Ihr dosya-Konto und Ereignisse aus allen zugehörigen Workspaces. Sie benötigen dafür weder einen bezahlten Tarif noch eine Workspace-Rolle. Drei Kanalschalter legen die Zustellungswege fest. Vierzehn Ereignisgruppen bestimmen, welche unterstützten Ereignisse darüber zugestellt werden dürfen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" alt="Einrichtung von Kontobenachrichtigungen: Zustellungskanäle, Ereignisgruppen und ein gespeichertes Testereignis." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie den Zustellungsweg über den Kanalschalter. Grenzen Sie darunter mit den Ereignisgruppen die Kontobenachrichtigungen ein. <a class="workflow-map-full" href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-light-href="/screenshots/notification-preferences-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/notification-preferences-workflow-map-2026-10-14-dark.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie Einstellungen ändern

Öffnen Sie `/profile/notifications`, während Sie im gewünschten Konto angemeldet sind. Warten Sie, bis die Gruppenliste geladen ist. Eine Schaltfläche **Speichern** gibt es nicht: Jede Änderung wird sofort für Ihr Konto gespeichert.

Die Schalter unter **Zustellungskanäle** wirken wie folgt:

- **In-App** bestimmt, ob zulässige persönliche und allgemeine Mitteilungen unter der Glocke und im Posteingang erscheinen.
- **E-Mail** ist der kontoweite E-Mail-Hauptschalter. Verpflichtende E-Mails können trotzdem gesendet werden, da der Zustellungsdienst sie immer als erforderlich behandelt.
- **Browser-Push** steuert die Zustellung an registrierte Webbrowser. Das Ausschalten löscht deren vorhandenes Push-Abonnement nicht.

Die Zustellung muss auch im Ereigniskatalog und für die Ereignisgruppe erlaubt sein. **Immer aktiv** bedeutet, dass sich die gesamte Gruppe nicht deaktivieren lässt. Der Hinweis „Some messages in this group are always sent and cannot be switched off.“ bedeutet: Gewöhnliche Ereignisse folgen dem Schalter, verpflichtende Einträge umgehen die Gruppenwahl. Für verpflichtende In-App- und Push-Mitteilungen gelten die Kanalschalter weiterhin. Verpflichtende E-Mails sind die dokumentierte Ausnahme.

## Schritte

1. Öffnen Sie **Profil → Mitteilungen** und prüfen Sie im Profil, ob Sie im richtigen Konto angemeldet sind.
2. Lassen Sie unter **Zustellungskanäle** nur die Zustellungswege aktiviert, über die Sie zulässige Ereignisse erhalten möchten.
3. Prüfen Sie die Ereignisgruppen. Deaktivieren Sie Gruppen, deren optionale Ereignisse Sie nicht erhalten möchten.
4. Ist **File activity** aktiv, legen Sie **Uploads to your workspace** und **Daily activity summary** einzeln fest. Beide sind anfangs deaktiviert, bis Sie zustimmen.
5. Warten Sie nach jedem Klick, bis die Anfrage abgeschlossen ist. Bei erfolgreichem Speichern bleibt der Schalter in der gewählten Stellung.
6. Laden Sie die Seite neu und prüfen Sie die vom Server geladenen Werte.
7. Lösen Sie ein harmloses Ereignis einer aktiven Gruppe aus, etwa einen Testkommentar zu einer nicht vertraulichen Datei. Prüfen Sie nur die von diesem Ereignis unterstützten Kanäle.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="dosya-Profil mit Kontoangaben zur Prüfung, für welches Konto die Benachrichtigungseinstellungen gelten." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie, ob Sie im richtigen Konto angemeldet sind, bevor Sie Einstellungen ändern, die in allen zugehörigen Workspaces gelten. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Wenn ein Schalter zurückspringt

Die Anzeige ändert sich zunächst vorläufig. Lehnt der Server eine Gruppenänderung ab, springt der Schalter zurück. dosya zeigt **Nicht gespeichert.** mit dem Serverfehler oder „Ihre Benachrichtigungseinstellung ließ sich nicht speichern.“ an. Bei einer Kanaländerung lautet die Meldung „Ihre Einstellung zum Zustellungskanal ließ sich nicht speichern.“. Stellen Sie die Verbindung wieder her, ändern Sie nur diesen Schalter erneut und laden Sie die Seite zur Prüfung des Serverwerts neu.

Diese Einstellungen löschen den Verlauf im Posteingang nicht und entziehen dem Browser keine Berechtigung. Jede Auswahl lässt sich auf derselben Seite rückgängig machen.

## Erwartetes Ergebnis

Nach dem Neuladen zeigt **Profil → Mitteilungen** die gespeicherten Kanal- und Gruppeneinstellungen. Ein gezielt ausgelöstes, zulässiges Ereignis erreicht nur die erlaubten, aktivierten Zustellungswege. Die Seite kennzeichnet weiterhin verpflichtende Mitteilungen, die sich auf Gruppenebene nicht ausschalten lassen.

## Weitere Anleitungen

- [E-Mail-Benachrichtigungen verwalten](/account/email-notifications)
- [Browser-Push-Benachrichtigungen aktivieren](/account/notifications-enable-browser-push)
- [Support kontaktieren](/troubleshooting/contact-support)
