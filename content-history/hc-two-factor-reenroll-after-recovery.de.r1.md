---
{
  "articleId": "hc-two-factor-reenroll-after-recovery",
  "locale": "de",
  "revision": 1,
  "title": "Zwei-Faktor-Authentifizierung nach Wiederherstellung neu einrichten",
  "summary": "Richten Sie Dosyas App-2FA nach einer Anmeldung per Notfallcode neu ein. Ersetzen Sie den alten Einrichtungsschlüssel und prüfen Sie neue Codes, bevor Sie die Sitzung sicher beenden.",
  "category": "account",
  "articleSlug": "two-factor-reenroll-after-recovery",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/login-2fa.tsx, apps/api/src/pages/api/auth/2fa/verify.ts, apps/api/src/pages/api/me/2fa/disable.ts und apps/api/src/pages/api/me/2fa/verify-totp.ts geprüft. Keine produktiven 2FA-Änderungen durchgeführt.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Zwei-Faktor-Authentifizierung nach Wiederherstellung neu einrichten",
    "Zwei-Faktor-Authentifizierung verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "c361c472c480214b0e843d4d510ba364b6d385c0d56a372a406d0e7363b03971"
}
---
Ein Notfallcode meldet Sie einmal an. Er deaktiviert weder die App-2FA noch stellt er den verlorenen Einrichtungsschlüssel wieder her. Nutzen Sie die vertrauenswürdige Sitzung, um den Faktor vor ihrem Ende zu ersetzen.

<figure class="help-screenshot"><a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp" alt="Neueinrichtung nach einmaligem Notfallcode über Disable 2FA, einen neuen Einrichtungsschlüssel der App und Ersatzcodes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die wiederhergestellte Sitzung, um den verlorenen Faktor zu löschen, Verify and enable abzuschließen und den neuen Codesatz aufzubewahren. <a href="/screenshots/two-factor-reenroll-after-recovery-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Schließen Sie die Anmeldung mit E-Mail/Passwort ab. Wählen Sie **Stattdessen einen Notfallcode nutzen**, geben Sie einen Code im Format XXXX-XXXX ein und wählen Sie **Notfallcode nutzen**. Leerzeichen und Bindestriche werden normalisiert. Ein erfolgreicher Code wird atomar als verbraucht markiert.
2. Die Anmeldeabfrage ist 5 Minuten gültig und erlaubt 5 Versuche. Die Fehlermeldung zeigt die verbleibenden Versuche: **Invalid code. N attempts remaining.** Bei erreichter Versuchsgrenze: **Too many attempts. Please log in again.**
3. Öffnen Sie **Profil → Passwort & 2FA**. Prüfen Sie, ob Sie das aktuelle Passwort kennen. Ein reines OAuth-Konto muss eines festlegen, bevor es 2FA deaktivieren kann.
4. Wählen Sie **Deaktivieren**, geben Sie das Passwort ein und bestätigen Sie mit **2FA deaktivieren**. Das löscht den alten Einrichtungsschlüssel und alle übrigen alten Notfallcodes.
5. Wählen Sie sofort **Authentifizierungs-App aktivieren**, scannen Sie den neuen QR-Code, geben Sie die sechs Ziffern ein und wählen Sie **Prüfen und aktivieren**.
6. Bewahren Sie die zehn neu angezeigten Notfallcodes auf und prüfen Sie das Kennzeichen **Authentifizierungs-App**.
7. Prüfen Sie die Sitzungen, wenn Diebstahl oder ein kompromittiertes Konto zum Verlust des Faktors geführt haben.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Passwort- und Zwei-Faktor-Einstellungen: Password and 2FA in der Seitenleiste markiert, Enable authenticator sichtbar." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Die sichtbare Zeile Authenticator meldet Not enabled. Ihre Schaltfläche beginnt eine erneute Einrichtung. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Zwischen Deaktivierung und erfolgreicher Einrichtung hat das Konto kurz keinen zweiten Faktor. Lassen Sie niemanden auf den angemeldeten Browser zugreifen. Schließen Sie die Neueinrichtung ab, ohne den Browser unbeaufsichtigt zu lassen.

## Erwartetes Ergebnis

Der zum Zugang genutzte Notfallcode ist nicht erneut nutzbar. Der verlorene Einrichtungsschlüssel funktioniert nicht mehr und die Ersatz-App liefert gültige TOTP-Codes. Nur der neue Notfallcodesatz bleibt verfügbar.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Zwei-Faktor-Wiederherstellung nutzen](/account/two-factor-recovery)
