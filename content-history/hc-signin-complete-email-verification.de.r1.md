---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "de",
  "revision": 1,
  "title": "E-Mail-Adresse vor der Anmeldung bestätigen",
  "summary": "Bestätigen Sie Ihre Dosya-E-Mail mit dem neuesten sechsstelligen Code. Beachten Sie Gültigkeit und Versuchslimits und stellen Sie den Zugriff bei Zustellfehlern sicher wieder her.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts und apps/api/src/lib/verification-lockout.ts geprüft. Keine produktive Authentifizierung versucht.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "E-Mail-Bestätigung vor Anmeldung abschließen",
    "Details zur Wiederherstellung der Kontoanmeldung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab4640eb9ae23537be436fea1176a83c762d221bcecd9b8b6e51418b486263c"
}
---
Die Passwortanmeldung weist ein unbestätigtes Konto mit **Please verify your email before signing in.** ab. Die Bestätigungsseite akzeptiert den sechsstelligen Code, der an die vorgemerkte Adresse gesendet wurde. Jeder Code ist 10 Minuten gültig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Vierstufige E-Mail-Bestätigung: Verify your email, sechsstelliger Code, Resend code nach 30 Sekunden und Ziel nach der Anmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Ablaufgrafik zeigt die Adressprüfung, den neuesten sechsstelligen Code, die Wartezeit bis zum erneuten Versand und entweder Welcome oder den Pfad zur ausstehenden Einlösung. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie nach der Registrierung oder über den Bestätigungslink **E-Mail-Bestätigung**. Prüfen Sie die angezeigte Adresse.
2. Geben Sie genau sechs Ziffern ein und wählen Sie **E-Mail bestätigen**. Andere Eingaben werden lokal mit **Geben Sie den 6-stelligen Code aus Ihrer E-Mail ein.** abgewiesen.
3. Nutzen Sie nur die neueste Nachricht. **Neu senden** macht alle älteren ungenutzten Codes ungültig, erstellt einen neuen 10 Minuten gültigen Bestätigungscode und zeigt **Ein neuer Code wurde an Ihre E-Mail-Adresse gesendet.**
4. Warten Sie zwischen Versandversuchen mindestens 30 Sekunden. Frühe Anfragen melden **Please wait Ns before requesting another code.** Pro IP-Adresse sind 5 Versandversuche je Stunde erlaubt.
5. Pro Code sind 5 abgesendete Versuche erlaubt. Bei abgelaufener oder fehlender Abfrage erscheint **This code has expired. Request a new one.** oder **No active verification code. Request a new one.**
6. Falsche Eingaben führen auch über neue Codes hinweg zu kontoweiten Sperren: 10 Fehlversuche: 15 Minuten; 20: 1 Stunde; ab 30: 24 Stunden.
7. Bleibt die E-Mail aus, prüfen Sie Spam/Quarantäne. Nutzen Sie dann **Support kontaktieren** oder **Andere E-Mail-Adresse verwenden**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Verify your email mit sechsstelliger Codeeingabe, Verify email, Resend code, Contact support und Use a different email." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>Das Formular nennt die Zieladresse. Unter Codeeingabe, Bestätigung und erneutem Versand stehen Links zur Wiederherstellung. <a href="/screenshots/account-email-verification-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Zudem gilt ein Anfragelimit von 20 Bestätigungsanfragen pro IP-Adresse in 15 Minuten. Ein erfolgreicher Code wird verbraucht und ist nicht erneut nutzbar.

## Erwartetes Ergebnis

Dosya bestätigt die E-Mail, hebt die Sperre für gescheiterte Bestätigungen auf, erstellt eine 30-tägige Browsersitzung und löscht das Cookie der vorgemerkten E-Mail. Die Bestätigungs-API liefert `/welcome`. Die Webseite prüft zuerst den gespeicherten Pfad für die Weiterleitung nach der Anmeldung: Eine ausstehende Einlösung führt zu `/redeem`, sonst öffnet der Browser **Willkommen**. Spätere Passwortanmeldungen melden keine unbestätigte E-Mail mehr.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Anmeldemethoden verstehen](/account/identity-and-sign-in)
