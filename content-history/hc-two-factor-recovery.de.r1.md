---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "de",
  "revision": 1,
  "title": "Zugriff wiederherstellen, wenn der zweite Faktor fehlt",
  "summary": "Nutzen Sie einen gespeicherten Notfallcode einmalig, wenn Ihr Authentifizierungsgerät fehlt. Ersetzen Sie danach die Codes und prüfen Sie die Kontosicherheit.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-12 den aktuellen 2FA-Anmeldeweg mit Notfallcode, die einmalige Nutzung und die Neugenerierung anhand der lokalen aktuellen Web-App, API und automatisierten Tests geprüft. Kein echter Notfallcode wurde eingegeben oder erfasst. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Weitergabe und Erhalt der mit dem Aufrufer verknüpften Zugangsdaten soweit zutreffend präzisiert, Web-Widerruf und Kontaktanweisungen für Abgemeldete abgeglichen und das TOTP-Fenster mit drei Zeitschritten von der Toleranz für Uhrabweichungen unterschieden. Prüftermin und Aufnahmen des vollständigen Artikels behalten ihren ursprünglichen Geltungsbereich. Keine Kontoaktion in der Produktivumgebung ausgeführt.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Authentifizierungsgerät verloren",
    "Notfallcode",
    "2FA-Wiederherstellung",
    "zweiter Faktor",
    "Telefon verloren"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
Bei der Einrichtung der Zwei-Faktor-Authentifizierung per Authentifizierungs-App erhalten Sie einmalige Notfallcodes. Nutzen Sie einen, wenn Sie das Kontopasswort kennen, aber keinen Zugriff auf das Authentifizierungsgerät haben.

2FA per E-Mail verwendet keine Notfallcodes für Authentifizierungs-Apps. Stellen Sie den Postfachzugriff wieder her oder wenden Sie sich vertraulich mit nicht geheimen Kontodaten an den Support.

## Bevor Sie beginnen

- Melden Sie sich zuerst wie gewohnt mit E-Mail und Passwort an.
- Suchen Sie die bei der Einrichtung gespeicherten Notfallcodes. Senden Sie sie nie an den Support oder andere Personen.
- Nutzen Sie ein vertrauenswürdiges Gerät und eine private Verbindung.
- Jeder Notfallcode gilt nur einmal.

## Schritte: Anmeldung mit einem Notfallcode

1. Wählen Sie unter **Zwei-Faktor-Authentifizierung** die Option **Stattdessen einen Notfallcode nutzen**.
2. Geben Sie einen unbenutzten Code im angezeigten Format ein.
3. Wählen Sie **Notfallcode nutzen**.
4. Öffnen Sie nach der Anmeldung **Profil → Passwort & 2FA**.
5. Prüfen Sie die Anzahl verbleibender Notfallcodes.
6. Sind Codes offengelegt oder fast aufgebraucht, wählen Sie die Neugenerierung und bestätigen Sie mit dem aktuellen Passwort.
7. Bewahren Sie die neuen Codes offline auf. Die Neugenerierung macht den bisherigen Satz ungültig.
8. Richten Sie ein Ersatzgerät zur Authentifizierung ein, wenn das ursprüngliche Gerät endgültig nicht mehr verfügbar ist.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Dosya-Seite Two-factor authentication mit Feld Recovery code und Schaltfläche Use recovery code." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie Use a recovery code instead, geben Sie einen unbenutzten Code ein und fahren Sie fort. Zeigen Sie in Screenshots oder Support-Nachrichten keinen echten Code. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein gültiger, unbenutzter Notfallcode bestätigt den zweiten Faktor und erstellt eine angemeldete Sitzung. Der Code wird als benutzt markiert und kann keine weitere Anmeldung bestätigen.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Dosya-Einstellungen Password and two-factor authentication mit aktivierter Authentifizierung und verbleibenden Notfallcodes." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Kehren Sie danach zu Password & 2FA zurück, prüfen Sie die Methode und ersetzen Sie bei Bedarf die Notfallcodes. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Einschränkungen und Sicherheit

- Notfallcodes gelten für 2FA per Authentifizierungs-App und nur einmal.
- Die Neugenerierung macht alle unbenutzten Codes des alten Satzes ungültig.
- Das Zurücksetzen des Kontopassworts hebt die Pflicht zum zweiten Faktor nicht auf.
- Der Support sollte nie nach Passwort, Authentifizierungscode oder Notfallcode fragen.
- Fehlen Authentifizierungsgerät und sämtliche Notfallcodes, kann eine vertrauliche Prüfung zur Kontowiederherstellung nötig sein. Öffentliche Angaben garantieren keine Wiederherstellung.

## Fehlerbehebung

**Der Code wird abgelehnt.** Prüfen Sie auf Übertragungsfehler und nutzen Sie einen anderen unbenutzten Code desselben Satzes. Bereits benutzte oder durch Neugenerierung ungültige Codes funktionieren nicht.

**Die Seite erwartet sechs Ziffern.** Wählen Sie **Stattdessen einen Notfallcode nutzen**, bevor Sie den alphanumerischen Notfallcode eingeben.

**Das Konto nutzt E-Mail-2FA.** Dafür gibt es keine Notfallcodes. Stellen Sie den Postfachzugriff wieder her und fordern Sie bei der Anmeldung einen neuen E-Mail-Code an.

**Gerät und Notfallcodes fehlen.** Öffnen Sie in einer noch angemeldeten, vertrauenswürdigen Sitzung **Passwort & 2FA** und erzeugen Sie neue Codes. Ohne eine solche Sitzung nutzen Sie das [öffentliche Kontaktformular](https://dosya.dev/contact/). Geben Sie keine Geheimnisse weiter.

## Verwandte Anleitungen

- [Zwei-Faktor-Authentifizierung aktivieren](/account/two-factor)
- [Anmelden und vergessenes Passwort zurücksetzen](/account/reset-password)
- [Auf verdächtige Kontoaktivitäten reagieren](/account/suspicious-activity)
