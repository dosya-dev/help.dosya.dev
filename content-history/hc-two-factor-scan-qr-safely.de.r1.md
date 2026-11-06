---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "de",
  "revision": 1,
  "title": "QR-Code der Authentifizierungs-App sicher scannen",
  "summary": "Scannen Sie Dosyas QR-Code lokal, halten Sie den eingebetteten Einrichtungsschlüssel geheim und bestätigen Sie den sechsstelligen Einrichtungscode, ohne Zugangsdaten offenzulegen.",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/profile/password.tsx und apps/api/src/lib/totp.ts geprüft. Keine produktiven 2FA-Änderungen durchgeführt.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "QR-Code für Zwei-Faktor-Authentifizierung sicher scannen",
    "Zwei-Faktor-Authentifizierung verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
Der App-QR-Code enthält denselben unverschlüsselten Einrichtungsschlüssel, der darunter steht. Wer einen der beiden Werte kopiert, kann Ihre künftigen Codes erzeugen. Behandeln Sie die Einrichtungsansicht wie ein Passwort.

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="Sichere QR-Einrichtung: Enable authenticator, lokale QR-Darstellung, kontrollierter Scan, Verify and enable und separate Codeaufbewahrung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Einrichtungsweg hält den wiederverwendbaren QR-Einrichtungsschlüssel auf Geräten unter Ihrer Kontrolle. Zur Aktivierung ist ein neuer sechsstelliger Code erforderlich. <a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Nutzen Sie ein privates Gerät und öffnen Sie **Profil → Passwort & 2FA → Authentifizierungs-App aktivieren**.
2. Dosya stellt den QR-Code aus der otpauth-URI in Ihrem Browser dar. Er wird nicht an einen externen QR-Bilddienst gesendet.
3. Scannen Sie ihn mit einer Authentifizierungs-App unter Ihrer Kontrolle. Scheitert der Scan, geben Sie den angezeigten Einrichtungsschlüssel manuell ein.
4. Prüfen Sie, ob der App-Eintrag **dosya.dev** und Ihre Konto-E-Mail nennt. Die URI gibt SHA-1, sechs Ziffern und einen 30-Sekunden-Takt vor.
5. Versenden Sie den QR-Code oder den Einrichtungsschlüssel nicht per Chat, E-Mail, Ticket oder Screenshot. Das QR-Bild enthält wiederverwendbare Zugangsdaten, keinen einmaligen Anmeldecode.
6. Geben Sie einen neuen Code unter **6-stelliger Code** ein und wählen Sie **Prüfen und aktivieren**. Zum Ausgleich abweichender Uhren akzeptiert Dosya jeweils einen angrenzenden 30-Sekunden-Schritt davor und danach.
7. Bewahren Sie die angezeigten Notfallcodes separat auf und schließen Sie den Dialog mit **Fertig**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Zwei-Faktor-Einstellungen vor QR-Einrichtung: Authenticator als Not enabled und Enable authenticator grün markiert." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Die gewählte Ansicht Password and 2FA zeigt Authenticator als Not enabled über der grünen Einrichtungsschaltfläche. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Wurde der QR-Code vor der Bestätigung offengelegt, brechen Sie ab und öffnen Sie die Einrichtung neu, um einen anderen Einrichtungsschlüssel vorzumerken. Nach der Aktivierung ersetzen Sie den Faktor durch kontrolliertes Deaktivieren und erneutes Aktivieren.

## Erwartetes Ergebnis

Die Authentifizierungs-App erzeugt von Dosya bestätigte Codes. Der QR-Code verlässt die zur Einrichtung genutzten Geräte unter Ihrer Kontrolle nicht und die Einstellungen zeigen das Kennzeichen **Authentifizierungs-App**. Das Scannen ohne **Prüfen und aktivieren** aktiviert 2FA nicht.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Zwei-Faktor-Wiederherstellung nutzen](/account/two-factor-recovery)
