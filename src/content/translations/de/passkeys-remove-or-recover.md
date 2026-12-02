---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "de",
  "revision": 2,
  "title": "Passkey entfernen oder nach Geräteverlust wiederherstellen",
  "summary": "Einen dosya-Passkey umbenennen oder entfernen. Dazu: was tun, wenn Smartphone oder Laptop mit dem Passkey verloren gehen, gestohlen oder ersetzt werden, und wie das Zurücksetzen des Passworts hilft.",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/web/src/pages/profile/passkeys.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/[id].ts, apps/api/src/lib/passkeys/assertion.ts, apps/api/src/lib/passkeys/reset.ts, apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/auth/reset-password-code.ts, apps/api/src/lib/notifications/catalog.ts, apps/mobile/src/profile/PasskeysSection.tsx und apps/mobile/src/i18n/messages/en.json. In der Produktivumgebung wurde kein Passkey umbenannt, entfernt oder zurückgesetzt, und die Mobil-App wurde nicht auf einem Gerät ausgeführt.",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "Passkey entfernen",
    "Passkey umbenennen",
    "Passkey Smartphone verloren",
    "gestohlenes Gerät",
    "Passkey nach Zurücksetzen entfernt"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
Ihre Passkeys stehen unter **Profil → Passwort & 2FA** im Abschnitt **Passkeys**. Dort können Sie einem Passkey einen eindeutigeren Namen geben oder ihn aus Ihrem Konto entfernen. Das Entfernen betrifft nur die Anmeldung mit diesem Passkey. Ihr Passwort, die Anmeldung über Google, GitHub oder Apple und die Zwei-Faktor-Einstellungen bleiben unverändert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Vier Schritte: einen Passkey unter Passwort &amp; 2FA finden, ihn umbenennen, den Passkey eines verlorenen Geräts entfernen und auf dem neuen Gerät einen hinzufügen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie zuerst den Passkey des verlorenen Geräts, beenden Sie dann dessen Sitzungen und fügen Sie auf dem neuen Gerät einen Passkey hinzu. <a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Passkey umbenennen

1. Öffnen Sie im Web [Passwort & 2FA](https://app.dosya.dev/profile/password).
2. Suchen Sie den Passkey in der Liste **Passkeys** und wählen Sie **Umbenennen**.
3. Geben Sie unter **Passkey umbenennen** den neuen Namen ein. Er darf bis zu 60 Zeichen lang sein.
4. Wählen Sie **Speichern** und achten Sie auf **Passkey umbenannt**.

Umbenennen ist nur im Web möglich. Die Mobil-App zeigt die Liste, hat aber keine Schaltfläche zum Umbenennen.

## Schritte: Passkey entfernen

1. Öffnen Sie **Passwort & 2FA** und suchen Sie den Passkey unter **Passkeys**.
2. Wählen Sie **Entfernen**. Auf dem Smartphone tippen Sie in der Zeile des Passkeys auf **Entfernen**.
3. Der Dialog **Sind Sie sicher?** nennt den Passkey und sagt, dass damit keine Anmeldung mehr möglich ist. Wählen Sie zur Bestätigung **Entfernen**.
4. Achten Sie auf **Passkey entfernt**. Der Passkey verschwindet aus der Liste.

Wir senden eine Benachrichtigung mit dem Titel **A passkey was removed from your account**. Haben Sie ihn nicht selbst entfernt, ändern Sie sofort Ihr Passwort.

Das Entfernen in dosya löscht den Passkey nicht von Ihrem Gerät oder aus Ihrem Passwortmanager. Den übrig gebliebenen Eintrag können Sie dort selbst löschen. Eine Anmeldung bei dosya ist damit in keinem Fall mehr möglich.

## Wenn Sie ein Gerät verlieren oder ersetzen

Prüfen Sie zuerst die Zeile des Passkeys. Das Abzeichen **Synchronisiert** bedeutet, dass Ihr Passwortmanager ihn sichert. Meist können Sie sich damit weiterhin auf einem anderen Gerät mit demselben Passwortmanager anmelden. Ein Passkey ohne dieses Abzeichen lag nur auf dem verlorenen Gerät.

1. **Melden Sie sich anders an.** Verwenden Sie E-Mail-Adresse und Passwort, **Mit Google fortfahren**, **Mit GitHub fortfahren** oder **Mit Apple fortfahren** oder einen synchronisierten Passkey auf einem anderen Gerät. Ist die Zwei-Faktor-Authentifizierung aktiv, brauchen Sie für diese Methoden weiterhin Ihren Code oder einen Notfallcode.
2. **Entfernen Sie den verlorenen Passkey.** Öffnen Sie **Passwort & 2FA** und entfernen Sie den Passkey, der nach dem fehlenden Gerät benannt ist. Das Datum unter **Zuletzt verwendet** hilft, ihn zu erkennen.
3. **Beenden Sie die alten Sitzungen.** Ein verlorenes Gerät ist eventuell noch angemeldet. Folgen Sie [Dosya nach dem Verlust eines angemeldeten Geräts sichern](/account/sessions-lost-device-response), um es abzumelden.
4. **Fügen Sie auf dem neuen Gerät einen Passkey hinzu.** Siehe [Passkey hinzufügen und damit anmelden](/account/passkeys).

## Wenn Sie sich gar nicht mehr anmelden können

War das verlorene Gerät Ihr einziger Zugang, setzen Sie Ihr Passwort auf der Anmeldeseite zurück. Die Schritte stehen in [Anmelden und ein vergessenes Passwort zurücksetzen](/account/reset-password).

Das Zurücksetzen des Passworts entfernt alle Passkeys Ihres Kontos, nicht nur den verlorenen. So kann ein Passkey, den jemand anderes hinzugefügt hat, das Zurücksetzen nicht überdauern. Wir senden eine Benachrichtigung mit dem Titel **Your passkeys were removed**. Sind Sie wieder angemeldet, fügen Sie auf Ihren verbliebenen Geräten neue Passkeys hinzu.

## Erwartetes Ergebnis

Der verlorene oder unerwünschte Passkey steht nicht mehr unter **Passkeys** und ermöglicht keine Anmeldung. Ihre anderen Passkeys funktionieren weiter, außer Sie setzen Ihr Passwort zurück.

## Fehlerbehebung

- **Der Passkey ließ sich nicht entfernen.** oder **Der Passkey ließ sich nicht umbenennen.** Laden Sie die Seite neu und versuchen Sie es erneut.
- **Passkey not found** bedeutet, dass er bereits entfernt wurde, vielleicht auf einem anderen Gerät. Laden Sie die Liste neu.
- Erscheint ein entfernter Passkey weiterhin in der Anmeldeabfrage Ihres Geräts, ist das die Kopie in Ihrem Passwortmanager. Wählen Sie ihn, erscheint **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Löschen Sie ihn im Passwortmanager.

## Weitere Anleitungen

- [Passkey hinzufügen und damit anmelden](/account/passkeys)
- [Dosya nach dem Verlust eines angemeldeten Geräts sichern](/account/sessions-lost-device-response)
- [Zugriff wiederherstellen, wenn der zweite Faktor fehlt](/account/two-factor-recovery)