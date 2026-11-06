---
{
  "articleId": "hc-two-factor-move-new-phone",
  "locale": "de",
  "revision": 1,
  "title": "Zwei-Faktor-Authentifizierung auf ein neues Telefon übertragen",
  "summary": "Übertragen Sie Dosyas App-2FA auf ein Ersatztelefon, ohne Zugriff zu verlieren. Bewahren Sie Ihre Wiederherstellungsmöglichkeiten, deaktivieren Sie 2FA und richten Sie sie sicher neu ein.",
  "category": "account",
  "articleSlug": "two-factor-move-new-phone",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/disable.ts und apps/api/src/pages/api/me/2fa/verify-totp.ts geprüft. Keine produktiven 2FA-Änderungen durchgeführt.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Zwei-Faktor-Authentifizierung auf neues Telefon übertragen",
    "Zwei-Faktor-Authentifizierung verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "87828d2a15950116c7e019f8a2f8149e26c488e067e82aa8bf5956cc93288f20"
}
---
Die Weboberfläche hat keine direkte Schaltfläche zum Telefonwechsel. Sie müssen 2FA deaktivieren und **Authentifizierungs-App** erneut aktivieren. Das ersetzt Einrichtungsschlüssel und Notfallcodesatz. Behalten Sie das alte Telefon, die aktuelle Sitzung und einen ungenutzten Notfallcode bis zum Erfolg der neuen Einrichtung.

<figure class="help-screenshot"><a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp" alt="2FA-Übertragung von Disable und Current password über neuen QR-Code, Verify and enable und neue Notfallcodes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Beim Wechsel werden der alte Einrichtungsschlüssel und die Codes gezielt gelöscht. Danach richten Sie das Ersatztelefon ein und testen eine separate Anmeldung. <a href="/screenshots/two-factor-move-new-phone-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich in einem vertrauenswürdigen Browser an. Prüfen Sie, ob Sie das Kontopasswort kennen. Reine OAuth-Konten müssen zuerst **Passwort festlegen** nutzen, weil das Deaktivieren von 2FA ein Passwort erfordert.
2. Bewahren Sie einen ungenutzten Notfallcode offline auf. Löschen Sie die Daten des alten Telefons noch nicht.
3. Wählen Sie unter **Profil → Passwort & 2FA** die Aktion **Deaktivieren**. Geben Sie **Aktuelles Passwort** ein und wählen Sie **2FA deaktivieren**. Falsche Zugangsdaten melden **Incorrect password**.
4. Beachten Sie den Übergang: Das Deaktivieren löscht aktive und vorgemerkte Einrichtungsschlüssel sowie alle bestehenden Notfallcodes. Das Konto hat vorübergehend keinen zweiten Faktor.
5. Wählen Sie **Authentifizierungs-App aktivieren**, scannen Sie den neuen QR-Code auf dem Ersatztelefon, geben Sie einen neuen sechsstelligen Code ein und wählen Sie **Prüfen und aktivieren**.
6. Sichern Sie die 10 neuen Codes. Prüfen Sie das Kennzeichen **Authentifizierungs-App**, bevor Sie sich abmelden oder die Daten des alten Geräts löschen.
7. Testen Sie eine separate Anmeldung mit dem neuen Telefon. Die 2FA-Abfrage ist 5 Minuten gültig und erlaubt 5 Versuche. Nach wiederholtem Scheitern müssen Sie die Anmeldung neu starten.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Dosya Password and two-factor auth mit Authenticator als Not enabled und grünem Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt die deaktivierte Authentifizierungs-App und den Einstieg zur Einrichtung unter der Karte Password. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Deaktivierung und erneute Aktivierung erzeugen verpflichtende Sicherheitsmitteilungen. Stammt eine Aktion nicht von Ihnen, ändern Sie sofort das Passwort und prüfen Sie die Sitzungen.

## Erwartetes Ergebnis

Nur der Einrichtungsschlüssel des Ersatztelefons erzeugt akzeptierte App-Codes. Der vorherige Einrichtungsschlüssel und sämtliche alten Notfallcodes sind ungültig. Jeder der zehn neuen Codes kann künftig einmalig eine Anmeldung wiederherstellen.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Zwei-Faktor-Wiederherstellung nutzen](/account/two-factor-recovery)
