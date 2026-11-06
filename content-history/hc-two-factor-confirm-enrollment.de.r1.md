---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "de",
  "revision": 1,
  "title": "Einrichtung der Zwei-Faktor-Authentifizierung bestätigen",
  "summary": "Bestätigen Sie die Einrichtung Ihrer Authentifizierungs-App für Dosya mit einem neuen sechsstelligen Code. Beachten Sie das Zeitfenster und sichern Sie den Notfallcodesatz offline.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts und apps/api/src/lib/totp-consume.ts geprüft. Keine produktiven 2FA-Änderungen durchgeführt. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Verteilung und gegebenenfalls Erhalt der mit dem Aufrufer verknüpften Zugangsdaten präzisiert, Webwiderruf und Kontaktanweisungen im abgemeldeten Zustand angeglichen sowie das TOTP-Fenster mit drei Zeitschritten von der tolerierten Uhrzeitabweichung unterschieden. Bestehendes Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Umfang. Keine Aktion an einem produktiven Konto durchgeführt.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Zwei-Faktor-Einrichtung bestätigen",
    "Zwei-Faktor-Authentifizierung verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
**Authentifizierungs-App aktivieren** erstellt einen vorgemerkten Einrichtungsschlüssel. Die Zwei-Faktor-Authentifizierung ist erst aktiv, wenn Dosya einen sechsstelligen Code annimmt. Aktivierung des Schlüssels und Erzeugung der Notfallcodes erfolgen in einem Datenbankvorgang.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Einrichtungsweg von Enable authenticator und QR-Scan über Verify and enable bis zu zehn Notfallcodes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Einrichtung ist erst aktiv, wenn ein neuer sechsstelliger TOTP-Code angenommen wurde und die Ansicht Recovery codes erscheint. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Passwort & 2FA → Authentifizierungs-App aktivieren**.
2. Scannen Sie den QR-Code oder geben Sie den Einrichtungsschlüssel in Ihrer Authentifizierungs-App ein. Die Einrichtung nutzt den Aussteller **dosya.dev**, sechs Ziffern, SHA-1 und einen Takt von 30 Sekunden.
3. Wechselt der aktuelle Code gleich, warten Sie auf einen neuen. Geben Sie alle sechs Ziffern ein und wählen Sie **Prüfen und aktivieren**.
4. Dosya akzeptiert den aktuellen 30-Sekunden-Schritt sowie je einen angrenzenden davor und danach. Diese drei Schritte umfassen 90 Sekunden. Das erlaubt keine Uhrzeitabweichung von 90 Sekunden. Ungültiger Wert: **Invalid code. Check your authenticator app and try again.**
5. Ohne begonnene Einrichtung oder vorgemerkten Einrichtungsschlüssel: **No TOTP secret found. Start setup first.**
6. Sichern Sie nach erfolgreicher Aktivierung alle 10 Notfallcodes mit **Alle kopieren** oder **Herunterladen**. Wählen Sie dann **Fertig**.
7. Prüfen Sie zurück in der Einstellungszeile das Kennzeichen **Authentifizierungs-App** und **Verbleibende Codes: 10 von 10**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Passwort- und Zwei-Faktor-Seite: Password and 2FA ausgewählt, Authenticator mit Not enabled und Schaltfläche Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Die abgebildeten Einstellungen zeigen die noch deaktivierte Authentifizierungs-App und die Schaltfläche zum Beginn der Einrichtung. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Zeitschritt des Einrichtungscodes wird als verbraucht gespeichert. Derselbe App-Code kann deshalb nicht sofort eine Anmeldung abschließen. Schließen Sie den Dialog vor der Bestätigung, bleibt 2FA unverändert.

## Erwartetes Ergebnis

Der vorgemerkte verschlüsselte Einrichtungsschlüssel wird zum aktiven App-Schlüssel, die Methode wird auf TOTP umgestellt. Zehn Hashes einmal nutzbarer Notfallcodes ersetzen jeden früheren Satz. Eine verpflichtende Sicherheitsmitteilung hält die Aktivierung der App-2FA fest.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Zwei-Faktor-Wiederherstellung nutzen](/account/two-factor-recovery)
