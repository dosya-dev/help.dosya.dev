---
{
  "articleId": "hc-notifications-verify-email-delivery",
  "locale": "de",
  "revision": 1,
  "title": "Zustellung von E-Mail-Benachrichtigungen prüfen",
  "summary": "Prüfen Sie den E-Mail-Kanal, die Ereignisregeln, den Posteingang und Pflichtmitteilungen. Unterscheiden Sie Abbestellung, Zustellfehler und Verzögerungen beim Maildienst.",
  "category": "account",
  "articleSlug": "notifications-verify-email-delivery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode lokal anhand von apps/web/src/pages/profile/notifications.tsx, apps/api/src/lib/notifications/notify.ts und apps/api/src/lib/email/notification-template.ts geprüft. Keine E-Mail über die Produktion versendet.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "E-Mail-Benachrichtigung Zustellung prüfen",
    "Benachrichtigungszustellung prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "383f2f94a1ed2a1722643bf1d61edab4f6893594bf3c3998dec5fb9cb0808ceb"
}
---
Dosya bietet keine Aktion **Send test email**. Eine E-Mail wird nur gesendet, wenn der Ereigniskatalog E-Mail vorsieht und das Konto diesen Kanal zulässt. Einige Sicherheits- und Kontomitteilungen sind verpflichtend. Sie werden auch bei deaktiviertem Kanal **E-Mail** oder deaktivierter Gruppe gesendet. Die Fußzeile weist darauf hin, dass sie nicht abbestellt werden können.

<figure class="help-screenshot"><a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp" alt="Prüfung der E-Mail-Zustellung über Kanal und Ereignisgruppe, Dosya-Posteingang und Suche im Empfängerpostfach." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Zustellungskanäle und die Ereignisgruppe anhand eines sicheren Ereignisses, des zugehörigen App-Eintrags und des aktuellen Kontopostfachs. <a href="/screenshots/notifications-verify-email-delivery-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Mitteilungen → Zustellungskanäle** und aktivieren Sie **E-Mail** für normale E-Mails.
2. Aktivieren Sie darunter die Ereignisgruppe. Eine untergeordnete Option wirkt nur bei aktivierter übergeordneter Gruppe. Gruppen mit **Immer aktiv** lassen sich nicht deaktivieren. Ein Hinweis kennzeichnet Gruppen mit einzelnen Pflichtmitteilungen.
3. Lösen Sie einmal ein sicheres Ereignis aus, das laut Dokumentation E-Mail unterstützt. Reine Browser-Push- oder App-Ereignisse sind kein E-Mail-Test.
4. Prüfen Sie das Postfach der Adresse aus **Profil → Identität**, dann Spam, Junk, Werbung, Quarantäne und betriebliche Mailregeln. E-Mails aus dem Ereigniskatalog nutzen den Ereignisbetreff und das Dosya-Benachrichtigungslayout.
5. Vergleichen Sie App-Mitteilung und E-Mail. Die Zustellung wird für beide Wege unabhängig voneinander versucht. Ein App-Eintrag kann bestehen, obwohl der Maildienst die E-Mail ablehnt oder verzögert.
6. Fehlt eine in Dosya sichtbare verpflichtende Sicherheitsmitteilung als E-Mail, notieren Sie vor dem Supportkontakt Ereigniszeit, Kontoadresse und Benachrichtigungstitel.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Seite Identity mit der Konto-E-Mail-Adresse, die eine aktivierte Benachrichtigung empfangen soll." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die unter Identity gezeigte E-Mail-Adresse, um nach dem Ereignisbetreff in Posteingang, Spam, Quarantäne und betrieblichen Mailregeln zu suchen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Schalter werden sofort gespeichert. Misslingt das Speichern, kehrt der vorherige Zustand zurück. Es erscheint **Nicht gespeichert.** mit dem Serverfehler oder **Ihre Einstellung zum Zustellungskanal ließ sich nicht speichern.**

## Erwartetes Ergebnis

Ein Ereignis mit E-Mail-Unterstützung erreicht die aktuelle Kontoadresse, wenn der E-Mail-Kanal und die Gruppe aktiviert sind. Verpflichtende Sicherheits- und Konto-E-Mails können unabhängig davon ankommen und haben keinen Abmeldelink. Dosya zeigt Empfängern keinen Zustellnachweis. Praktische Prüfungen sind der Vergleich mit dem App-Posteingang und die Suche im Postfach beim Maildienst.

## Weitere Anleitungen

- [Legen Sie Benachrichtigungseinstellungen fest](/account/notification-preferences)
- [Beheben Sie Benachrichtigungsprobleme](/troubleshooting/notifications)
