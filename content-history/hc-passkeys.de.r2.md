---
{
  "articleId": "hc-passkeys",
  "locale": "de",
  "revision": 2,
  "title": "Passkey hinzufügen und damit anmelden",
  "summary": "Passkey unter Passwort & 2FA erstellen, benennen und sich per Gesicht, Fingerabdruck oder Geräte-PIN im Web, am Computer oder auf dem Smartphone bei dosya anmelden.",
  "category": "account",
  "articleSlug": "passkeys",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: apps/web/src/pages/profile/passkeys.tsx, apps/web/src/pages/profile/password.tsx, apps/web/src/components/passkey-prompt.tsx, apps/web/src/pages/login.tsx, apps/web/src/lib/passkey-sign-in.ts, apps/web/src/pages/connect/desktop-passkey.tsx, apps/web/src/i18n/messages/en.json, apps/api/src/pages/api/me/passkeys/options.ts, apps/api/src/pages/api/me/passkeys/index.ts, apps/api/src/pages/api/me/passkeys/prompt.ts, apps/api/src/lib/passkeys/proof.ts, apps/api/src/lib/passkeys/routes.ts, apps/api/src/lib/notifications/catalog.ts, apps/desktop/src/renderer/pages/LoginPage.tsx, apps/mobile/src/profile/PasskeysSection.tsx, apps/mobile/src/ui/PasskeySignIn.tsx und apps/mobile/src/i18n/messages/en.json. Für diese Anleitung wurde kein Passkey in der Produktivumgebung erstellt oder verwendet, und die Abläufe in der Mobil- und Desktop-App wurden nicht auf einem Gerät ausgeführt.",
  "related": [
    "hc-two-factor",
    "hc-identity-methods",
    "hc-sessions"
  ],
  "keywords": [
    "Passkey",
    "Passkey hinzufügen",
    "mit Passkey anmelden",
    "Anmeldung mit Face ID",
    "Fingerabdruck",
    "Anmeldung ohne Passwort"
  ],
  "sourceRevision": 2,
  "sourceHash": "8ea2be3d7746913c07ac73eb95e3fa6751015d8307c8c0193605a646afc06be7"
}
---
Mit einem Passkey melden Sie sich per Gesicht, Fingerabdruck oder Geräte-PIN bei dosya an. Sie tippen kein Passwort ein, und es wird kein Zwei-Faktor-Code abgefragt. Den Passkey verwahrt Ihr Gerät oder Ihr Passwortmanager. Wir speichern nur den öffentlichen Teil des Schlüsselpaars, der allein nicht zur Anmeldung reicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-help-workflow-2026-11-27.webp" alt="Vier Schritte: Passkeys unter Passwort &amp; 2FA öffnen, Ihre Identität bestätigen, den Passkey benennen und erstellen und sich damit anmelden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fügen Sie unter <strong>Passwort &amp; 2FA</strong> einen Passkey hinzu und wählen Sie beim nächsten Mal <strong>Mit Passkey anmelden</strong>. <a class="workflow-map-full" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Melden Sie sich in einem Browser bei dosya an, der Passkeys unterstützt. Andernfalls zeigt die Seite **Dieser Browser unterstützt keine Passkeys.**, und die Schaltfläche zum Hinzufügen bleibt ausgegraut.
- Überlegen Sie, wie Sie Ihre Identität bestätigen. Hat Ihr Konto ein Passwort, geben Sie es ein. Haben Sie sich mit Google, GitHub oder Apple registriert und nie ein Passwort festgelegt, schicken wir Ihnen stattdessen einen 6-stelligen Code per E-Mail.
- Jedes Konto kann bis zu 20 Passkeys haben.
- Ein Passkey entsperrt den Vault nicht. Der Vault fragt weiterhin nach seiner eigenen Passphrase.

## Schritte: Passkey im Web hinzufügen

1. Öffnen Sie das Avatar-Menü, wählen Sie **Profil** und dann **Passwort & 2FA**. Sie können auch direkt [Passwort & 2FA](https://app.dosya.dev/profile/password) aufrufen.
2. Scrollen Sie zum Abschnitt **Passkeys** und wählen Sie **Neuer Passkey**. Der Dialog **Neuer Passkey** öffnet sich.
3. Bestätigen Sie Ihre Identität.
   - Mit Passwort: Geben Sie es unter **Aktuelles Passwort** ein und wählen Sie **Fortfahren**.
   - Ohne Passwort: Sobald Sie den Dialog öffnen, schicken wir Ihnen einen Code per E-Mail. Geben Sie ihn unter **6-stelliger Code** ein und wählen Sie **Fortfahren**. Kommt er nicht an, wählen Sie **Neu senden**.
4. Geben Sie dem Passkey einen Namen. Wir schlagen einen Namen nach Ihrem Gerät vor, etwa **iPhone**, **Mac** oder **Windows**. Sie können ihn ändern. Namen dürfen bis zu 60 Zeichen lang sein.
5. Wählen Sie **Passkey erstellen**. Ihr Browser oder Gerät bittet Sie, mit Gesicht, Fingerabdruck, PIN oder Sicherheitsschlüssel zu bestätigen.
6. Warten Sie auf **Passkey hinzugefügt** und die Zeile **Sie können sich jetzt mit diesem Passkey anmelden.**

Nach der Anmeldung sehen Sie eventuell auch eine Leiste mit dem Text **Sign in faster with your face or fingerprint.** Wählen Sie **Passkey hinzufügen**, um dieselben Schritte zu starten, oder **Später**, um die Leiste auszublenden. Nach dem Ausblenden fragen wir in 30 Tagen erneut. Nach einem zweiten **Später** fragen wir nicht mehr.

## Schritte: Passkey in der Mobil-App hinzufügen

1. Öffnen Sie Ihr Profil und tippen Sie auf **Passwort & 2FA**.
2. Tippen Sie unter **Passkeys** auf **Passkey hinzufügen**.
3. Geben Sie unter **Passwort bestätigen** Ihr Passwort oder unter **Code aus der E-Mail eingeben** den per E-Mail erhaltenen Code ein und tippen Sie auf **Fortfahren**.
4. Bestätigen Sie die Systemabfrage. Die App benennt den Passkey nach Ihrem Smartphone-Modell.

Die Mobil-App kann Passkeys nicht umbenennen. Für einen eindeutigeren Namen benennen Sie ihn im Web um.

## Erwartetes Ergebnis

Der neue Passkey erscheint in der Liste **Passkeys** mit seinem Namen und einer Zeile wie **Hinzugefügt** mit dem Datum und **Not used yet**. Nach der ersten Anmeldung zeigt die Zeile stattdessen, wann er **Zuletzt verwendet** wurde. Das Abzeichen **Synchronisiert** bedeutet, dass Ihr Passwortmanager den Passkey sichert, sodass er auch auf Ihren anderen Geräten zur Verfügung stehen kann.

Außerdem erhalten Sie die Benachrichtigung **A passkey was added to your account**. Stammt der Passkey nicht von Ihnen, entfernen Sie ihn sofort und ändern Sie Ihr Passwort.

## Schritte: mit Passkey anmelden

- **Im Web:** Wählen Sie auf der Anmeldeseite **Mit Passkey anmelden** und bestätigen Sie die Abfrage. Sie müssen vorher keine E-Mail-Adresse eingeben.
- **In der Desktop-App:** Wählen Sie **Mit Passkey anmelden**. Ihr Browser öffnet eine Seite mit dem Titel **Sign in to the dosya desktop app**. Wählen Sie dort **Mit Passkey anmelden**. Nach der Abfrage zeigt die Seite **You can return to the desktop app**, und die App schließt die Anmeldung ab.
- **In der Mobil-App:** Tippen Sie auf dem Anmeldebildschirm auf **Mit Passkey anmelden** und bestätigen Sie die Abfrage.

Eine Anmeldung mit Passkey startet eine normale Sitzung. Sie erscheint zusammen mit Ihren anderen Geräten unter [aktive Sitzungen](/account/sessions).

## Fehlerbehebung

- **Dieses Gerät hat bereits einen Passkey für Ihr Konto.** Auf diesem Gerät ist bereits einer gespeichert. Verwenden Sie ihn oder entfernen Sie zuerst den alten.
- **Password is incorrect** oder **That code is not correct.** Prüfen Sie die Eingabe und versuchen Sie es erneut. Nach fünf Fehlversuchen warten Sie einige Minuten.
- **That code has expired. Request a new one.** Codes gelten 10 Minuten. Wählen Sie **Neu senden**.
- **You have reached the limit of 20 passkeys. Remove one to add another.** Entfernen Sie einen alten Passkey und versuchen Sie es dann erneut.
- **We couldn't sign you in with that passkey. Try again or use another sign-in method.** Der Passkey wurde möglicherweise aus Ihrem Konto entfernt oder gehört zu einem anderen Konto. Melden Sie sich stattdessen mit Ihrem Passwort oder über Ihren Identitätsanbieter an.
- **Auf diesem Gerät ließ sich kein Passkey verwenden. Versuchen Sie es erneut oder wählen Sie eine andere Anmeldemethode.** Das Gerät konnte die Abfrage nicht abschließen. Versuchen Sie es mit einem anderen Gerät oder einer anderen Anmeldemethode.
- **Dieser Link ist unvollständig** auf der Desktop-Seite bedeutet, dass der Browser ohne die Anmeldedaten geöffnet wurde. Beginnen Sie erneut in der Desktop-App.
- Auf einem Smartphone bedeutet **Aktivieren Sie auf diesem Gerät einen Passwortmanager, um einen Passkey zu speichern.**, dass noch kein Passwortmanager den Passkey speichern kann. Aktivieren Sie einen in den Einstellungen Ihres Smartphones.

Wird die Geräteabfrage ohne Bestätigung geschlossen, ändert sich nichts und es erscheint keine Fehlermeldung. Versuchen Sie es erneut, wenn Sie bereit sind.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung aktivieren](/account/two-factor)
- [Kontoidentität und Anmeldemethoden prüfen](/account/identity-and-sign-in)
- [Passkey entfernen oder nach Geräteverlust wiederherstellen](/account/passkeys-remove-or-recover)