---
{
  "articleId": "hc-password-reset",
  "locale": "de",
  "revision": 1,
  "title": "Anmelden und ein vergessenes Passwort zurücksetzen",
  "summary": "Fordern Sie einen Link zum Zurücksetzen an, legen Sie ein neues Passwort fest und schließen Sie bei Bedarf die Zwei-Faktor-Authentifizierung ab.",
  "category": "account",
  "articleSlug": "reset-password",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anmeldung, Passwort vergessen, Zurücksetzen und anschließende Zwei-Faktor-Authentifizierung wurden am 2026-10-12 anhand der aktuellen lokalen Web-App, API und Tests zur Passwortzurücksetzung geprüft. Die E-Mail-Zustellung wurde nicht im Produktivbetrieb getestet.",
  "related": [
    "hc-create-account",
    "hc-two-factor-recovery",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Passwort vergessen",
    "Passwort zurücksetzen",
    "anmelden",
    "E-Mail zum Zurücksetzen",
    "Anmeldung funktioniert nicht"
  ],
  "sourceRevision": 1,
  "sourceHash": "45f7af9afbb42e552beb33cdb78d1f90621eee6cb57a7d3b4abba3c0ad46a779"
}
---
Wählen Sie **Passwort vergessen?**, wenn Sie sich mit E-Mail-Adresse und Passwort nicht anmelden können. Der Link setzt das Passwort zurück. Bei aktivierter Zwei-Faktor-Authentifizierung müssen Sie vor dem Erstellen einer Sitzung auch den zweiten Faktor bestätigen.

## Bevor Sie beginnen

- Verwenden Sie die aktuelle E-Mail-Adresse Ihres dosya-Kontos.
- Melden Sie sich normalerweise über Google, GitHub oder Apple an? Ein ausschließlich so erstelltes Konto hat möglicherweise noch kein Passwort. Sie können es im Profil festlegen.
- Stellen Sie sicher, dass Sie auf Ihr E-Mail-Postfach und bei Bedarf auf die Authentifizierungs-App oder Ihre Notfallcodes zugreifen können.
- Verwenden Sie ein privates Gerät und schließen Sie die Seite mit dem Link zum Zurücksetzen, sobald Sie fertig sind.

## Passwortzurücksetzung anfordern und abschließen

1. Öffnen Sie die dosya-Anmeldeseite und wählen Sie **Passwort vergessen?**.
2. Geben Sie die E-Mail-Adresse Ihres Kontos ein und schließen Sie die Prüfung zum Schutz vor Missbrauch ab.
3. Wählen Sie **Link zum Zurücksetzen senden**.
4. Prüfen Sie Posteingang und Spamordner. Die Bestätigung verrät bewusst nicht, ob zur Adresse ein Konto besteht.
5. Öffnen Sie die neueste E-Mail zum Zurücksetzen und folgen Sie dem Link.
6. Geben Sie ein neues Passwort nach den angezeigten Vorgaben ein und bestätigen Sie es.
7. Senden Sie das Formular ab. Nach erfolgreicher Änderung sind ältere Links ungültig.
8. Geben Sie bei Aufforderung den Code aus der Authentifizierungs-App, den E-Mail-Code oder einen Notfallcode ein. Die Zwei-Faktor-Authentifizierung bleibt nötig.
9. Prüfen Sie nach der Anmeldung die aktiven Sitzungen und widerrufen Sie unbekannte.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Englische dosya-Seite zum Zurücksetzen des Passworts mit E-Mail-Feld, Sicherheitsprüfung und Schaltfläche Send reset link." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Geben Sie die E-Mail-Adresse Ihres Kontos ein und wählen Sie Send reset link, wie im englischen Screenshot gezeigt. Zum Schutz Ihrer Kontodaten lässt die Antwort keine Rückschlüsse darauf zu, ob das Konto existiert. <a href="/screenshots/account-password-reset-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der neueste gültige Link öffnet das Formular zum Zurücksetzen. Wird das neue Passwort angenommen, folgt ohne Zwei-Faktor-Authentifizierung die reguläre Anmeldung. Bei aktivierter Zwei-Faktor-Authentifizierung wird erst der zweite Faktor abgefragt und danach eine Sitzung erstellt.

## Beschränkungen und Sicherheitsverhalten

- Links zum Zurücksetzen sind nur begrenzt und nur zu diesem Zweck gültig. Meldet die Seite den Link als ungültig oder abgelaufen, fordern Sie einen neuen an.
- Wiederholte Anfragen können eine Wartezeit oder ein Anfragelimit auslösen.
- Das Formular bestätigt nicht, ob eine E-Mail-Adresse zu einem Konto gehört.
- Die Passwortänderung widerruft keine API-Schlüssel. Prüfen Sie diese bei Verdacht auf unbefugten Zugriff separat.
- Melden Sie sich bisher nur über einen externen Dienst an, nutzen Sie diesen oder legen Sie nach der Anmeldung im Profil ein Passwort fest.

## Fehlerbehebung

**Keine E-Mail erhalten?** Prüfen Sie Schreibweise und Spamordner und warten Sie die übliche Zustellzeit ab. Bei mehreren angeforderten Nachrichten nutzen Sie nur die neueste.

**Link abgelaufen oder schon verwendet?** Fordern Sie unter **Passwort vergessen?** einen neuen Link an.

**Neues Passwort gültig, zweiter Faktor blockiert?** Nutzen Sie bei einer Authentifizierungs-App einen gespeicherten Notfallcode. Siehe unten: Anleitung zur Wiederherstellung.

**Anmeldung über externen Dienst?** Nutzen Sie den ursprünglichen Dienst. Sind Sie bereits anderswo angemeldet, legen Sie unter **Profil → Passwort & 2FA** ein Passwort fest.

**Zurücksetzen nicht angefordert?** Öffnen Sie den Link nicht. Prüfen Sie am vertrauenswürdigen, bereits angemeldeten Gerät Sitzungen, Passwort, Zwei-Faktor-Einstellungen und API-Schlüssel.

## Weitere Anleitungen

- [Konto erstellen und E-Mail-Adresse bestätigen](/account/create-and-verify-account)
- [Zugriff wiederherstellen, wenn der zweite Faktor nicht verfügbar ist](/account/two-factor-recovery)
- [Bei verdächtigen Kontoaktivitäten handeln](/account/suspicious-activity)