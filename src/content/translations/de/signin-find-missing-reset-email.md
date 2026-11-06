---
{
  "articleId": "hc-signin-find-missing-reset-email",
  "locale": "de",
  "revision": 1,
  "title": "Fehlende E-Mail zum Zurücksetzen des Passworts finden",
  "summary": "Prüfen Sie Kontoadresse und gefilterte E-Mails. Beachten Sie die Wartezeit und fordern Sie eine aktuelle Dosya-Wiederherstellungsnachricht an, ohne offenzulegen, ob ein Konto existiert.",
  "category": "account",
  "articleSlug": "signin-find-missing-reset-email",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Seite für vergessene Passwörter, allgemeine Erfolgsmeldung, Pflicht zur bestätigten E-Mail, 10 Minuten Wartezeit für erneuten Versand, 30 Minuten Tokengültigkeit und Erzeugung der Zurücksetz-E-Mail am 2026-10-14 anhand lokaler Produktquellen und relevanter Tests geprüft. Der Screenshot nutzt ein isoliertes Konto.",
  "related": [
    "hc-password-reset",
    "hc-signin-replace-expired-reset-link",
    "hc-identity-methods"
  ],
  "keywords": [
    "E-Mail zum Passwortzurücksetzen nicht erhalten",
    "Dosya-Zurücksetzlink fehlt",
    "E-Mail bei vergessenem Passwort",
    "E-Mail zur Kontowiederherstellung",
    "Zurücksetz-E-Mail im Spam"
  ],
  "sourceRevision": 2,
  "sourceHash": "9dd365b24ed30effd7a6ed5908501222119f754ad5b9112a8823c3a11d370798"
}
---
Dosya zeigt nach einer Zurücksetzanfrage immer dieselbe Erfolgsmeldung, auch bei unbekannter oder unbestätigter Adresse. Das schützt die Privatsphäre des Kontos. Die Meldung bestätigt nur die Annahme der Anfrage, keinen E-Mail-Versand.

## Bevor Sie beginnen

- Notieren Sie die genaue übliche Anmeldeadresse samt Schreibweise und Domain.
- Prüfen Sie, ob das Konto nur über Google, Apple oder eine andere Anmeldemethode erstellt wurde.
- Behalten Sie Zugriff auf das E-Mail-Postfach samt Spam, Junk, Quarantäne und Weiterleitungsregeln.
- Geben Sie keine Screenshots mit Zurücksetz-URL oder Sicherheitsdetails des E-Mail-Kontos weiter.

## Schritte: Zurücksetz-E-Mail finden oder ersetzen

1. Öffnen Sie **Passwort vergessen?**, geben Sie die genaue Konto-E-Mail ein und schließen Sie die Bestätigungsabfrage ab.
2. Wählen Sie **Link zum Zurücksetzen senden** einmal. Die Seite sagt nur für den Fall eines bestehenden Kontos unter dieser Adresse einen Link zu.
3. Warten Sie einige Minuten. Suchen Sie dann in allen E-Mails nach **Reset your dosya.dev password** im Betreff und der Absenderdomain `dosya.dev`.
4. Prüfen Sie Spam, Junk, Werbung, priorisierte oder sonstige Postfach-Tabs, Unternehmensquarantäne und Postfachregeln.
5. Prüfen Sie, ob die Adresse bestätigt ist. Dosya sendet keine Passwortzurücksetzung an unbestätigte Kontoadressen.
6. Klicken Sie nicht wiederholt. Pro Konto erlaubt Dosya alle 10 Minuten eine Zurücksetz-E-Mail. Anfragen vor Ende dieser Wartezeit werden still ignoriert und zeigen dieselbe datenschutzwahrende Erfolgsmeldung.
7. Fordern Sie nach 10 Minuten eine neue Nachricht an, falls keine ankam. Öffnen Sie nur die neueste. Ein neu ausgestelltes Token macht ältere ungenutzte Zurücksetztoken ungültig.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Dosya-Seite zur Passwortwiederherstellung nach Öffnen einer gültigen Zurücksetz-E-Mail." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Eine gültige Wiederherstellungsnachricht öffnet das Dosya-Passwortformular. Halten Sie die URL geheim und nutzen Sie die neueste Nachricht. <a href="/screenshots/account-password-reset-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Eine aktuelle Zurücksetz-E-Mail erreicht das richtige bestätigte Postfach und öffnet in Dosya **Neues Passwort**. Der Link bleibt geheim und wird innerhalb seiner 30-minütigen Gültigkeit genutzt.

## Grenzen und wichtige Details

- Zurücksetzlinks sind 30 Minuten gültig und nur einmal nutzbar.
- Die Erfolgsseite bestätigt nicht, ob ein Konto zur eingegebenen Adresse existiert.
- Ein E-Mail-Dienst kann nach der Annahme durch Dosya die Zustellung verzögern oder die Nachricht in Quarantäne halten.
- Der Support sollte niemals Zurücksetz-URL, Passwort oder Zwei-Faktor-Code verlangen.

## Fehlerbehebung

**Vielleicht haben Sie eine andere Anmeldeadresse verwendet.** Prüfen Sie Passwortmanager-Einträge, frühere Dosya-Mitteilungen und den bei der Registrierung genutzten Identitätsanbieter. Testen Sie keine fremden Adressen.

**Die Nachricht ist da, der Link aber abgelaufen.** Warten Sie die Wartezeit ab, fordern Sie einen Ersatz an und nutzen Sie die neueste E-Mail.

**Trotz richtiger bestätigter Adresse und eines sorgfältigen erneuten Versuchs kommt keine Nachricht.** Kontaktieren Sie den Support vertraulich mit Adresse, ungefährer Anfragezeit und E-Mail-Dienst. Geben Sie weder Postfachpasswort noch Zurücksetzlink an.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Abgelaufenen Zurücksetzlink ersetzen](/account/signin-replace-expired-reset-link)
- [Anmeldemethoden verstehen](/account/identity-and-sign-in)
