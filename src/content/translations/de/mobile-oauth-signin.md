---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "de",
  "revision": 1,
  "title": "Auf dem Mobilgerät mit Google, Apple oder GitHub anmelden",
  "summary": "Melden Sie sich mobil mit Google, GitHub oder Apple an. Schließen Sie Anbieter- und Zwei-Faktor-Prüfungen ab und reagieren Sie sicher auf abgebrochene oder abgewiesene Rückrufe.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand der Quellen apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts sowie mobiler Authentifizierungsrouten/-tests geprüft. Kein Identitätsanbieter und keine produktive Sitzung kontaktiert.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "mobile OAuth-Anmeldung",
    "mobile Kontosicherheit",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
Dosya Mobile bietet bei der Anmeldung und Registrierung **Mit Google fortfahren**, **Mit GitHub fortfahren** und **Mit Apple anmelden**. iOS nutzt Apples natives Fenster, Android eine abgesicherte Anmeldung im Browser.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Mobiler OAuth-Anmeldeweg mit Anbieterauswahl, PKCE-Rückrufprüfung, optionaler Zwei-Faktor-Authentifizierung und Kontoprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Starten Sie jeden Anmeldeversuch beim Identitätsanbieter in Dosya, damit die Nonce und der einmalige Rückruf geprüft werden können. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Willkommen zurück** gegebenenfalls **Zuletzt verwendet**. Wählen Sie den mit dem gewünschten Dosya-Konto verknüpften Identitätsanbieter.
2. Nutzen Sie für Google und GitHub die Anbieterseite in der System-Anmeldesitzung. Dasselbe gilt für Apple unter Android. Bestätigen Sie Apple unter iOS im nativen Fenster.
3. Kehren Sie über `dosya://auth/callback` zurück. Die App gleicht die Rückruf-Nonce mit der ausstehenden Anmeldung ab und tauscht den Einmalcode mittels PKCE aus.
4. Verlangt Dosya Zwei-Faktor-Authentifizierung, geben Sie den Code aus der App oder E-Mail ein oder wählen Sie die Anmeldung per Notfallcode. OAuth umgeht die 2FA-Pflicht nicht.
5. Prüfen Sie nach dem Öffnen von **Dateien** die E-Mail auf der Kontokarte unter **Einstellungen**. Prüfen Sie auch **Meine Workspaces**.

Wenn Sie den Browser schließen oder Apples natives Fenster abbrechen, kehren Sie ohne Fehlermeldung zurück. Es wird keine Sitzung erstellt. Apple liefert den Namen eventuell nur bei der ersten Autorisierung. Anbieterzugangsdaten und PKCE-Verifier erscheinen nicht in der App.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profilansicht zur Prüfung des vom mobilen OAuth-Anbieter zurückgegebenen Kontos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie vor Workspace-Zugriffen die authentifizierte E-Mail mit der Anbieteridentität. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine erfolgreiche Anmeldung speichert mobile Zugriffs- und Erneuerungstokens im sicheren Speicher. Erneuerbare Sitzungen können bis zur serverseitigen Höchstdauer bestehen. Bei der Abmeldung wird die Sitzung dieses Geräts bestmöglich widerrufen. Ersetzt ein anderes Konto die gespeicherte Identität, löscht Dosya sofort Cache-Antworten und bereinigt kontobezogene lokale Daten.

## Erwartetes Ergebnis

Der Identitätsanbieter führt zu Dosya zurück, erforderliche 2FA wird abgeschlossen und die Karte unter **Einstellungen** zeigt das gewünschte Konto. Authentifizierung allein ändert keine Workspace-Dateien.

## Fehlerbehebung

**Der Browser öffnet nicht.** Die App zeigt **Die Anmeldeseite ließ sich nicht öffnen.** Prüfen Sie Standardbrowser, Verbindung und Inhaltsbeschränkungen. Versuchen Sie es erneut.

**Der Rückruf wurde unterbrochen.** Versuchen Sie es nach **Die Anmeldung wurde unterbrochen. Versuchen Sie es erneut.** erneut. Ein Anbietercode ist nur einmal nutzbar. Doppelte Zustellung durch Android-Browser und Deep-Link wird nach akzeptiertem Austausch ignoriert.

**Die App weist den Link ab.** **Dieser Anmeldelink stammt nicht aus dieser App. Versuchen Sie, sich erneut anzumelden.** bedeutet, dass die gespeicherte Nonce fehlt oder abweicht. Starten Sie die Anbieteranmeldung neu in Dosya, statt eine alte Rückruf-URL zu öffnen.

**Apple bricht ab.** Ohne Token: **Die Anmeldung mit Apple ließ sich nicht durchführen. Versuchen Sie es erneut.** Nicht nativ verfügbar: **Die Anmeldung mit Apple ist auf diesem Gerät nicht verfügbar.**

## Weitere Anleitungen

- [Vollständige mobile Anmeldung durchführen](/account/mobile-sign-in)
- [Aktive Sitzungen prüfen](/account/sessions)
