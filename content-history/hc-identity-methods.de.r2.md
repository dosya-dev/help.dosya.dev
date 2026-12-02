---
{
  "articleId": "hc-identity-methods",
  "locale": "de",
  "revision": 2,
  "title": "Kontoidentität und Anmeldemethoden prüfen",
  "summary": "Prüfen Sie die Konto-E-Mail-Adresse und ob ein Passwort festgelegt ist. Ergänzen Sie ein per OAuth erstelltes Konto sicher um die Passwortanmeldung, ohne sich auszusperren.",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Lokal geprüft anhand von apps/web/src/pages/profile/identity.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me.ts, apps/api/src/pages/api/me/password.ts und apps/web/src/pages/login.tsx. Diese reine Quellcodeprüfung umfasste keine echte Anmeldung und keine Anfrage an einen Identitätsanbieter.",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "dosya Anmeldemethoden",
    "Kontopasswort festlegen",
    "Anmeldung mit Google, GitHub oder Apple",
    "Kontoidentität"
  ],
  "sourceRevision": 7,
  "sourceHash": "ba74d1fc537808c74ef5dc1d32ed0b80732c28862248c42d0b6959bc96a07f4a"
}
---
dosya unterstützt E-Mail und Passwort sowie **Mit Google fortfahren**, **Mit GitHub fortfahren** und **Mit Apple fortfahren** auf der Anmeldeseite. Im Profil gibt es weder eine Liste verknüpfter Identitätsanbieter noch eine Aktion zum Trennen. Es zeigt die bestätigte Konto-E-Mail-Adresse und ob das Konto derzeit ein nutzbares Passwort hat.

Ein über Google, GitHub oder Apple erstelltes Konto kann **Password — Not set** anzeigen. In diesem Fall fügen Sie demselben Konto mit **Passwort festlegen** die Anmeldung mit E-Mail und Passwort hinzu. Die Anmeldung über den Identitätsanbieter bleibt bestehen. Das Passwort muss **8 bis 256 Zeichen** enthalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="Prüfung der Kontoidentität: bestätigte E-Mail-Adresse, Passwortstatus und sicherer Anmeldetest im privaten Fenster." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die E-Mail-Adresse unter <strong>Identity</strong> und dann <strong>Password & 2FA</strong>. Testen Sie ein neu festgelegtes Passwort anschließend im privaten Fenster. <a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Identität** und sehen Sie unter **E-Mail-Adresse** nach. **Verifiziert** bedeutet, dass die Adresse bestätigt wurde; bei **Unbestätigt** ist sie es nicht.
2. Öffnen Sie **Profil → Passwort & 2FA**.
3. Bietet die Zeile **Passwort** die Aktion **Passwort ändern**, unterstützt das Konto bereits die Anmeldung mit E-Mail und Passwort.
4. Bei **Nicht festgelegt** wählen Sie **Passwort festlegen**. Füllen Sie **Neues Passwort** und **Neues Passwort bestätigen** aus. Das Passwort muss mindestens 8 und höchstens 256 Zeichen enthalten.
5. Wählen Sie im Dialog **Passwort festlegen**. Es erscheint **Password set — You can now sign in with your email and password too.**
6. Lassen Sie die aktuelle Sitzung offen. Melden Sie sich in einem privaten Browserfenster mit der E-Mail-Adresse aus **Identität** und dem neuen Passwort an.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilansicht Identity mit der E-Mail-Adresse, die beim Anmeldetest zum geprüften Konto passen muss." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verwenden Sie für den Passworttest genau die hier gezeigte <strong>Email address</strong>. Das Ändern des Anzeigenamens ändert diese Identität nicht. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Regeln und Auswirkungen

Per OAuth erstellte Konten brauchen zum Festlegen des ersten Passworts kein aktuelles Passwort. Besteht schon eines, müssen Sie **Passwort ändern** nutzen und **Aktuelles Passwort** eingeben. Nach erfolgreicher Änderung bleiben die für die Anfrage verwendeten Zugangsdaten gültig; andere Browser- und Mobilsitzungen werden beendet. Rechnen Sie dort mit einer erneuten Anmeldung.

Ohne Passwort lässt sich die Zwei-Faktor-Authentifizierung im Webprofil nicht aktivieren, da die spätere Deaktivierung eine Passwortprüfung verlangt. Legen Sie zuerst ein Passwort fest und richten Sie dann 2FA per E-Mail oder Authentifizierungs-App ein.

Die Markierung der zuletzt genutzten Anmeldemethode wird im jeweiligen Browser gespeichert und dient nur als Hinweis. Sie ist keine verlässliche Liste der mit dem Konto verknüpften Identitätsanbieter.

## Fehlerbehebung

**Passwörter stimmen nicht überein** bedeutet, dass die beiden neu eingegebenen Passwörter voneinander abweichen. Unter 8 Zeichen erscheint **Passwort zu kurz**. Misslingt der Test im privaten Fenster, lassen Sie die ursprüngliche Sitzung offen, prüfen Sie erneut die E-Mail-Adresse und [setzen Sie das Passwort zurück](/account/reset-password), statt weiter zu raten.

## Erwartetes Ergebnis

Sie kennen die bestätigte E-Mail-Adresse und den Passwortstatus des Kontos. Mit dem neuen Passwort können Sie sich bei demselben Konto anmelden. Der Zugang über Google, GitHub oder Apple bleibt bestehen.

Sie können sich statt mit einem Passwort auch mit einem Passkey anmelden. Siehe [Passkey hinzufügen und damit anmelden](/account/passkeys).

## Weitere Anleitungen

- [Profileinstellungen aktualisieren](/account/profile-settings)
- [Passwort zurücksetzen](/account/reset-password)
- [Zwei-Faktor-Authentifizierung nutzen](/account/two-factor)
