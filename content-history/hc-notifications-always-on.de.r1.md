---
{
  "articleId": "hc-notifications-always-on",
  "locale": "de",
  "revision": 1,
  "title": "Verpflichtende dosya-Benachrichtigungen verstehen",
  "summary": "Erfahren Sie, welche Benachrichtigungen verpflichtend sind und welche Gruppen- und Kanalschalter sie umgehen. Prüfen Sie, warum erforderliche E-Mails weiterhin eintreffen können.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal geprüft am 2026-10-14 anhand von apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx und Tests der Benachrichtigungslogik. Es wurden keine Einstellungen in der Produktion geändert.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "Benachrichtigungen immer aktiv",
    "Zustellungseinstellungen für Benachrichtigungen",
    "dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
Einige Einträge im Benachrichtigungskatalog sind verpflichtend. dosya muss nachweisen können, dass wichtige Informationen zu Konto, Sicherheit, Abrechnung oder Moderation gesendet wurden. Die Einstellungs-API kennzeichnet Gruppen mit solchen Einträgen.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Benachrichtigungseinstellungen: vollständig oder teilweise verpflichtende Gruppen erkennen und Zustellungskanäle verstehen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hinweise auf immer aktive Mitteilungen kennzeichnen Nachrichten, die trotz deaktivierter Gruppe gesendet werden können, darunter erforderliche E-Mails. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie auf dem Mobilgerät **Einstellungen → Mitteilungen** oder im Web **Profil → Mitteilungen**.
2. Lesen Sie den Hinweis jeder Gruppe. Besteht eine Gruppe nur aus verpflichtenden Einträgen, steht dort **Immer aktiv** statt eines Schalters. Bei gemischten Gruppen steht **Some messages in this group are always sent and cannot be switched off.**
3. Stellen Sie optionale Gruppen und Kanäle getrennt ein. Ein verpflichtender Eintrag umgeht den Gruppenschalter.
4. Hinterlegen Sie eine gültige Konto-E-Mail-Adresse für erforderliche Mitteilungen. Verpflichtende E-Mails umgehen den E-Mail-Schalter, etwa bei Passwortänderung, Zahlungsfehler, geplanter Kontolöschung oder Inhaltsentfernung.
5. Für Push- und In-App-Mitteilungen gelten die Kanalschalter auch bei verpflichtenden Einträgen. Deaktivierte Kanäle können deren Zustellung dort unterdrücken. Erforderliche E-Mails bleiben zustellbar.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="dosya-Kontoprofil zur Prüfung der Benachrichtigungseinstellungen und verpflichtenden Mitteilungen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Welche Mitteilungen immer aktiv sind, bestimmt der Serverkatalog für das angemeldete Konto. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

„Immer aktiv“ gilt für Benachrichtigungstypen und nicht für jede Nachricht einer Gruppe. Gruppen zu Team, Freigaben oder Integrationen können verpflichtende und optionale Einträge enthalten. Auch bei deaktivierter Gruppe können deshalb erforderliche Mitteilungen eintreffen. Der Server liefert diese Einteilung dynamisch. Die Apps führen keine eigene fest codierte Liste.

## Erwartetes Ergebnis

Die Einstellungen unterscheiden vollständig verpflichtende, teilweise verpflichtende und optionale Gruppen. Optionale Mitteilungen folgen Ihrer Gruppen- und Kanalwahl. Erforderliche E-Mails können unabhängig vom E-Mail-Hauptschalter eintreffen.

## Fehlerbehebung

**Eine Mitteilung aus einer deaktivierten Gruppe trifft ein.** Prüfen Sie Betreff und Gruppenhinweis. Der Benachrichtigungstyp könnte verpflichtend sein und die Gruppenwahl deshalb umgehen.

**Verpflichtende Push-Mitteilung fehlt.** Dafür müssen Push aktiviert, die Betriebssystemberechtigung erteilt und ein Gerät registriert sein. Prüfen Sie Posteingang und E-Mails. Beheben Sie Fehler bei der Geräteregistrierung separat.

**Neben einer Gruppe fehlt der Schalter.** **Immer aktiv** kennzeichnet eine vollständig verpflichtende Gruppe. Es handelt sich nicht um einen Ladefehler.

## Weitere Anleitungen

- [Optionale Benachrichtigungen neben verpflichtenden Mitteilungen festlegen](/account/notification-preferences)
- [Sicherheitsbenachrichtigungen prüfen](/account/security-notifications)
