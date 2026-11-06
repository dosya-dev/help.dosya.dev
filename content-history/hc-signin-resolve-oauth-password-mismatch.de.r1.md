---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "de",
  "revision": 1,
  "title": "Identitätskonflikt zwischen OAuth und Passwort lösen",
  "summary": "Klären Sie Verwechslungen bei der Dosya-Anmeldung über Google, GitHub, Apple oder Passwort. Ermitteln Sie die ursprüngliche Anmeldemethode und fügen Sie ein Passwort hinzu.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts und apps/api/src/pages/api/me/password.ts geprüft. Keine produktive Authentifizierung versucht. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Verteilung und gegebenenfalls Erhalt der mit dem Aufrufer verknüpften Zugangsdaten präzisiert, Webwiderruf und Kontaktanweisungen im abgemeldeten Zustand angeglichen sowie das TOTP-Fenster mit drei Zeitschritten von der tolerierten Uhrzeitabweichung unterschieden. Bestehendes Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Umfang. Keine Aktion an einem produktiven Konto durchgeführt.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "OAuth- und Passwortkonflikt bei Anmeldung lösen",
    "Details zur Wiederherstellung der Kontoanmeldung",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Ein über Google, GitHub oder Apple erstelltes Konto hat zunächst kein nutzbares Dosya-Passwort. Ein geratenes Passwort des Identitätsanbieters führt wie jede gescheiterte Passwortanmeldung zu **Invalid email or password**.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="OAuth-Anmeldeablauf von Continue with Google, GitHub oder Apple über Password Not set zu Set a password." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Anmeldeweg führt zuerst zum verknüpften Identitätsanbieter zurück. Danach lässt sich bei Bedarf unter Password and 2FA ein Dosya-Passwort hinzufügen. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Nutzen Sie unter **Anmelden** den ursprünglich gewählten Identitätsanbieter: **Mit Google fortfahren**, **Mit GitHub fortfahren** oder **Mit Apple fortfahren**. **Zuletzt verwendet** zeigt nur die in diesem Browser gespeicherte Wahl, keine serverseitig bestätigte Kontohistorie.
2. Folgen Sie bei Anbieterfehlern der genauen Meldung. Fehlt eine E-Mail, verlangt sie eine bestätigte/öffentliche Anbieteradresse und E-Mail-Zugriff. Bei Abbruch meldet sie die abgebrochene Anmeldung. Andere Fehler bieten eine andere Methode an.
3. Öffnen Sie nach der Anbieteranmeldung **Profil → Passwort & 2FA**. Ein reines OAuth-Konto zeigt **Passwort — Nicht festgelegt** und **Passwort festlegen**.
4. Legen Sie ein Passwort mit mindestens 8 Zeichen fest. Ein aktuelles Passwort wird nicht verlangt, weil keines existiert. Erfolg: **Passwort festgelegt — Sie können sich jetzt auch mit Ihrer E-Mail-Adresse und Ihrem Passwort anmelden.**
5. Danach führen sowohl die verknüpfte Anbieteridentität als auch die Kombination aus E-Mail-Adresse und neuem Passwort zum selben Dosya-Konto.
6. Ändert sich die Anbieter-E-Mail, bleibt die stabile Subject-Kennung mit dem Konto verknüpft. Bei Erstverknüpfung kann eine übereinstimmende kanonische E-Mail den Identitätsanbieter mit einem bestehenden Dosya-Konto verbinden.
7. Kontaktieren Sie vor der Erstellung eines zweiten Kontos den Support, wenn der Identitätsanbieter eine andere Identität oder unzugängliche Relay-Adresse zurückgibt.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Dosya-Wiederherstellungsseite mit E-Mail-Eingabe für das gewünschte Konto, statt ein zweites Konto zu erstellen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die Kontowiederherstellung oder den ursprünglichen Identitätsanbieter, wenn eine unzugängliche Relay-Adresse oder andere Anbieteridentität die Anmeldung verhindert. <a href="/screenshots/account-password-reset-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein Passwort festzulegen ist eine Sicherheitsänderung. Der Aufrufer und direkt verknüpfte Zugangsdaten desselben Geräts bleiben angemeldet. Andere Browser-/Mobilzugangsdaten werden widerrufen, die Cache-Invalidierung beginnt. Ein anderes Worker-Isolat oder ein Edge-Cache kann die Autorisierung kurzzeitig beibehalten. Prüfen Sie danach die Ablehnung mit einer neuen authentifizierten Anfrage auf einem anderen Gerät unter Ihrer Kontrolle. Das Anbieterpasswort wird nicht geändert.

## Erwartetes Ergebnis

Der ursprüngliche Identitätsanbieter meldet Sie im gewünschten Dosya-Konto an. **Passwort festlegen** ergänzt bei Bedarf eine zweite funktionierende Methode. Workspace-Mitgliedschaften und Dateien bleiben beim ermittelten Konto und wechseln nicht zwischen Identitäten.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Anmeldemethoden verstehen](/account/identity-and-sign-in)
