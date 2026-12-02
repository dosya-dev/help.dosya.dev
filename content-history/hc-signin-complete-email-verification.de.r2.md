---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "de",
  "revision": 2,
  "title": "E-Mail-Adresse vor der Anmeldung bestätigen",
  "summary": "Bestätigen Sie Ihre E-Mail-Adresse bei Dosya mit dem neuesten sechsstelligen Code: Gültigkeit, Versuchslimits und was zu tun ist, wenn keine E-Mail ankommt.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts und apps/api/src/lib/verification-lockout.ts geprüft. Keine produktive Authentifizierung versucht.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "E-Mail-Bestätigung vor Anmeldung abschließen",
    "Kontozugriff wiederherstellen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Bei der Anmeldung mit Passwort wird ein unbestätigtes Konto mit **Please verify your email before signing in.** abgewiesen. Die Bestätigungsseite akzeptiert den sechsstelligen Code, der an die hinterlegte Adresse gesendet wurde. Jeder Code ist 10 Minuten gültig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Vierstufige E-Mail-Bestätigung: Verify your email, sechsstelliger Code, Resend code nach 30 Sekunden und Ziel nach der Anmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Ablaufgrafik zeigt die Adressprüfung, den neuesten sechsstelligen Code, die Wartezeit bis zum erneuten Versand und entweder Welcome oder den Pfad zur ausstehenden Einlösung. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie nach der Registrierung oder über den Bestätigungslink **E-Mail-Bestätigung**. Prüfen Sie die angezeigte Adresse.
2. Geben Sie genau sechs Ziffern ein und wählen Sie **E-Mail bestätigen**. Andere Eingaben weist das Formular mit **Geben Sie den 6-stelligen Code aus Ihrer E-Mail ein.** ab.
3. Nutzen Sie nur die neueste Nachricht. **Neu senden** macht alle älteren ungenutzten Codes ungültig, erstellt einen neuen Bestätigungscode, der 10 Minuten gültig ist, und zeigt **Ein neuer Code wurde an Ihre E-Mail-Adresse gesendet.**
4. Warten Sie zwischen zwei Anforderungen mindestens 30 Sekunden. Bei zu frühen Anfragen erscheint **Please wait Ns before requesting another code.** Pro IP-Adresse sind 5 Anforderungen pro Stunde möglich.
5. Pro Code haben Sie 5 Eingabeversuche. Ist der Code abgelaufen oder gibt es keinen aktiven Code, erscheint **This code has expired. Request a new one.** oder **No active verification code. Request a new one.**
6. Fehlversuche zählen auch über neue Codes hinweg und sperren die Bestätigung für das ganze Konto: nach 10 Fehlversuchen für 15 Minuten, nach 20 für 1 Stunde, ab 30 für 24 Stunden.
7. Bleibt die E-Mail aus, prüfen Sie den Spam- oder Quarantäneordner. Nutzen Sie dann **Support kontaktieren** oder **Andere E-Mail-Adresse verwenden**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Verify your email mit sechsstelliger Codeeingabe, Verify email, Resend code, Contact support und Use a different email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Das Formular nennt die Zieladresse. Unter Codeeingabe, Bestätigung und erneutem Versand stehen Links zur Wiederherstellung. <a href="/screenshots/account-email-verification-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Zudem gilt pro IP-Adresse ein Anfragelimit von 20 Bestätigungsanfragen in 15 Minuten. Ein bereits angenommener Code lässt sich kein zweites Mal verwenden.

## Erwartetes Ergebnis

Dosya bestätigt die E-Mail-Adresse, hebt die Sperre für gescheiterte Bestätigungen auf, erstellt eine 30-tägige Browsersitzung und löscht das Cookie mit der hinterlegten Adresse. Die Bestätigungs-API liefert `/welcome`. Die Webseite prüft zuerst den gespeicherten Pfad für die Weiterleitung nach der Anmeldung: Eine ausstehende Einlösung führt zu `/redeem`, sonst öffnet der Browser **Willkommen**. Bei späteren Anmeldungen mit Passwort erscheint kein Hinweis auf eine unbestätigte E-Mail-Adresse mehr.

Schließen Sie die Bestätigung innerhalb von 24 Stunden nach der Registrierung ab. Länger unbestätigte E-Mail-Registrierungen werden gelöscht, wie [die 24-Stunden-Regel zur Bestätigung](/account/unverified-signup-removal) erklärt.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Anmeldemethoden verstehen](/account/identity-and-sign-in)
