---
{
  "articleId": "hc-mobile-two-factor-signin",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Zwei-Faktor-Anmeldung abschließen",
  "summary": "Schließen Sie die mobile Dosya-Anmeldung mit E-Mail-, App- oder ungenutztem Notfallcode ab. Stellen Sie bei Gültigkeitsende oder Versuchslimit den Zugang sicher wieder her.",
  "category": "account",
  "articleSlug": "mobile-two-factor-signin",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand der Quellen apps/mobile/app/(auth)/2fa.tsx, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/authStore.ts, apps/api/src/pages/api/auth/mobile/login.ts, apps/api/src/pages/api/auth/mobile/2fa.ts, apps/api/src/lib/totp.ts, apps/api/src/lib/totp-consume.ts und apps/api/src/lib/recovery.ts geprüft. Keine echte E-Mail, Authentifizierungs-App, physisches Telefon oder produktive Sitzung getestet.",
  "related": [
    "hc-mobile-signin",
    "hc-two-factor",
    "hc-sessions"
  ],
  "keywords": [
    "mobile Dosya-2FA",
    "Anmeldung per E-Mail-Bestätigungscode",
    "Authentifizierungs-App für Cloud-Speicher",
    "Anmeldung per Notfallcode",
    "Versuchslimit für zwei Faktoren"
  ],
  "sourceRevision": 6,
  "sourceHash": "47a14fa7aedbd00446453010a992f9f86ada1f41e5e74079c54a4dd1da15340a"
}
---
Ist im Konto E-Mail- oder App-2FA aktiv, verlangt Dosya nach Passwort- oder Anbieteranmeldung den zweiten Faktor. Der erste erfolgreiche Faktor erstellt eine **fünfminütige** Abfrage, noch keine angemeldete Mobilsitzung.

Die mobile Ansicht akzeptiert die im Konto benannte Methode und bietet **Notfallcode verwenden**. Workspace-Rollen und Abonnementtarife ändern diese Kontosicherheitsprüfung nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" alt="Mobiler Zwei-Faktor-Anmeldeweg mit fünfminütiger Abfrage, Bestätigungswahl und neuer Sitzung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schließen Sie die angeforderte Bestätigungsmethode für Ihr Konto vor dem Ende der Gültigkeit ab oder nutzen Sie einen aufbewahrten Notfallcode. <a class="workflow-map-full" href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-two-factor-signin-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Schließen Sie unter **Willkommen zurück** den Anmeldeschritt mit Passwort, Google, GitHub oder Apple für das gewünschte Konto ab.
- Öffnen Sie für E-Mail-2FA das zugehörige Postfach. Nutzen Sie die neueste Nachricht, deren Betreff mit dem sechsstelligen Code beginnt.
- Nutzen Sie bei App-2FA den aktuellen sechsstelligen Wert für `dosya.dev`.
- Fehlt beides, suchen Sie einen ungenutzten Notfallcode, den Sie bei der Aktivierung oder Neuerstellung der App-2FA erhalten haben.

## Schritte

1. Warten Sie auf die Ansicht **Zwei-Faktor-Authentifizierung**.
2. Lesen Sie den Untertitel: Bei der E-Mail-Methode steht dort **Geben Sie den Code ein, den wir Ihnen per E-Mail gesendet haben**, bei der App-Methode **Geben Sie den Code aus Ihrer Authentifizierungs-App ein.**.
3. Geben Sie sechs Ziffern unter **Code** ein und wählen Sie **Prüfen**. App-Codes wechseln alle 30 Sekunden. Dosya akzeptiert das aktuelle sowie je ein angrenzendes Intervall zum Ausgleich abweichender Uhren.
4. Tippen Sie zur Wiederherstellung auf **Notfallcode verwenden**. Das Feld wird zu **Notfallcode**, die zweite Aktion zu **Authentifizierungscode verwenden**.
5. Geben Sie einen gespeicherten Notfallwert ein. Erzeugte Codes enthalten acht Zeichen im Format `XXXX-XXXX`. Leerzeichen und Bindestrich werden bei der Prüfung ignoriert.
6. Tippen Sie einmal auf **Prüfen**. Ein gültiger Faktor wird verbraucht und öffnet die Tabs der angemeldeten Sitzung.
7. Öffnen Sie **Einstellungen**, die Identitätskarte und **Sitzungen**. Suchen Sie die neue Zeile mit **Dieses Gerät**. Sie belegt den abgeschlossenen zweiten Faktor und die neu erstellte Mobilsitzung.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilidentität zur Kontoprüfung nach mobiler Zwei-Faktor-Abfrage." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie nach der Bestätigung die Konto-E-Mail, bevor Sie die neu erstellte Sitzung nutzen. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Erst wenn der Server den Faktor annimmt, schließt sich die Bestätigungsansicht. Dosya speichert ein einstündiges mobiles Zugriffstoken und erneuerbare Zugangsdaten mit höchstens 60 Tagen Gültigkeit. Es zeigt das gewünschte Konto und führt das Telefon unter **Sitzungen**.

## Grenzen und unumkehrbare Folgen

- Jede nicht leere Eingabe verbraucht während einer gültigen Abfrage einen von fünf Versuchen. Die Fehlermeldung nennt die verbleibenden Versuche.
- Ist die Grenze erreicht, meldet Dosya **Too many attempts. Please log in again.** Eine neue Passwort- oder Anbieteranmeldung ist nötig.
- Die Abfrage endet fünf Minuten nach dem ersten Faktor. Mobil gibt es keinen Neuversand-Schalter. Starten Sie die Anmeldung neu, um eine neue Abfrage samt E-Mail-Code zu erhalten.
- Ein für eine gesicherte Aktion akzeptierter App-Code ist im selben Zeitfenster nicht wiederverwendbar.
- Ein Notfallcode gilt einmal. Zwei gleichzeitige Anfragen mit demselben gespeicherten Code können nicht beide erfolgreich sein.
- Die TOTP-Einrichtung erstellt zehn Notfallcodes. Die aktuelle Zahl steht unter **Einstellungen → Sicherheit**. Eine Neuerstellung macht den alten Satz ungültig.

## Fehlerbehebung

**Die Meldung lautet „Invalid code. 4 attempts remaining.“** Prüfen Sie die angeforderte Methode. Nutzen Sie die neueste E-Mail oder warten Sie auf ein neues App-Intervall. Raten Sie nicht weiter: Jede Ablehnung verbraucht einen Versuch.

**Dosya meldet „This challenge has expired. Please log in again.“** Kehren Sie zu **Willkommen zurück** zurück. Wiederholen Sie den ersten Faktor und schließen Sie die neue Abfrage innerhalb von fünf Minuten ab.

**Sie sehen „This challenge has already been used. Please log in again.“** Eine frühere erfolgreiche Anfrage hat das Token verbraucht. Starten Sie die Anmeldung neu, statt dieselbe Ansicht abzusenden.

**Ein App-Code wird direkt nach einer anderen Anmeldung abgewiesen.** Akzeptierte TOTP-Intervalle gelten serverseitig einmal. Warten Sie auf den nächsten sechsstelligen Wert der App.

**Die E-Mail kommt nicht an.** Prüfen Sie Spam und Kontoadresse. Meldet der erste Schritt **Could not send verification email. Try again.**, versuchen Sie die gesamte Anmeldung später neu. Bei einem Versandfehler wird keine einlösbare Abfrage gespeichert.

## Weitere Anleitungen

- [Auf dem Mobilgerät bei Dosya anmelden](/account/mobile-sign-in)
- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Sitzungen prüfen und widerrufen](/account/sessions)
