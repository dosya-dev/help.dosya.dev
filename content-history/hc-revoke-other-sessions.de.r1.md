---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "de",
  "revision": 1,
  "title": "Alle anderen angemeldeten Sitzungen widerrufen",
  "summary": "Beenden Sie mit „Alle anderen Sitzungen beenden“ den Browser- und App-Zugriff auf anderen Geräten. Die Zugangsdaten Ihres aktuellen Geräts bleiben aktiv.",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/auth/credential-revocation.ts und packages/test-harness/tests/me-sessions.int.test.ts nachvollzogen. Es wurden kein Produktionskonto, Benachrichtigungskanal oder externer Dienst kontaktiert. Gezielte Widerrufs-Cache-Korrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/kv-cache.ts geprüft: Die Invalidierung leert das aktuelle Isolat und fordert die KV-Löschung an. Andere bereits aktive Isolate oder Edge-Caches können kurz noch Zugriffsfreigaben behalten. Prüfen Sie nach wirksamer Invalidierung die Ablehnung einer neuen Anfrage auf einem kontrollierten Gerät. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine produktive Sitzung widerrufen.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "andere Sitzungen widerrufen",
    "andere Geräte abmelden",
    "Dosya-Kontosicherheit",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**Alle anderen Sitzungen beenden** meldet jede andere aktive Browsersitzung und jedes andere mobile App-Token Ihres Kontos ab. Die anfragenden Zugangsdaten bleiben aktiv. Führen Sie dies daher von einem vertrauten Gerät aus. Die Kontosicherheitsaktion hängt weder vom aktiven Workspace noch von Ihrer Workspace-Rolle ab.

Die Liste **Aktive Sitzungen** vereint Browser- und App-Zugänge. Browserzeilen können Geräteklasse, Browser, gespeicherte geografische Angaben oder IP-Adresse und Anmeldezeit zeigen. Mobile Zeilen zeigen **dosya.dev app** und ihre letzte Aktivität. In der Web-App trägt die aktuelle Zeile die Markierung **Aktuell**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Aktuelle Sitzung erkennen und alle Browser- und App-Zugangsdaten anderer Geräte widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie auf einem vertrauten Gerät die mit <strong>Current</strong> markierte Sitzung, bevor Sie alle anderen Browser- und App-Anmeldungen beenden. <a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie auf dem vertrauten Gerät, das angemeldet bleiben soll, **Profil → Sitzungen**.
2. Suchen Sie **Aktuell**. Vergleichen Sie Geräte- und Browsernamen, geografische Angaben oder IP sowie den Aktivitätstext mit dem Gerät vor Ihnen.
3. Prüfen Sie die anderen Zeilen. Bei mehr als einer Sitzung zeigt die Web-Seite darunter **Alle anderen Sitzungen beenden**.
4. Wählen Sie **Alle anderen Sitzungen beenden**. Die Web-Aktion startet sofort ohne Bestätigungsdialog.
5. Warten Sie auf **Sitzungen widerrufen — Sie sind jetzt überall sonst abgemeldet.**
6. Lassen Sie die Liste neu laden. Ihr aktuelles Gerät muss erhalten bleiben. Nach wirksamer Cache-Invalidierung sollte ein Browser oder eine App auf einem anderen Gerät unter Ihrer Kontrolle bei einer neuen authentifizierten Anfrage die Anmeldung verlangen.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profilnavigation zur kontoweiten Sicherheitsseite für aktive Sitzungen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Sitzungswiderruf gilt für das im Profil gezeigte angemeldete Konto. Ein Workspace-Wechsel ändert nicht, welche Geräte abgemeldet werden. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Was widerrufen wird

Die Aktion entfernt andere Browsersitzungen und widerruft andere mobile Tokens. Danach beginnt die Invalidierung ihrer Authentifizierungs-Caches. Andere Worker-Isolate oder Edge-Caches können kurzzeitig noch Zugriff erlauben. Prüfen Sie nach wirksamer Invalidierung mit einer neuen authentifizierten Anfrage, ob ein Gerät unter Ihrer Kontrolle, dessen Zugangsdaten widerrufen wurden, abgewiesen wird. Auch verknüpfte Zugangsdaten für Dateien-Erweiterungen, die mit einem widerrufenen Gerät erstellt wurden, werden widerrufen. Verknüpfte Zugangsdaten der aktuellen Browser- oder App-Sitzung bleiben erhalten. Sie gehören zum Gerät, das Sie behalten möchten.

Die Aktion gelingt auch, wenn keine andere Sitzung mehr besteht. Enthält die Liste nur einen Eintrag, blendet die Web-Oberfläche die Schaltfläche aus.

Die Aktion ändert weder Ihr Passwort noch deaktiviert sie API-Schlüssel. Sie widerruft keine öffentlichen Freigabelinks und entfernt keine Workspace-Mitgliedschaften. Ändern Sie bei verdächtigem Zugriff nach der Prüfung der Geräteliste das Passwort. Auch das beendet andere Kontositzungen.

## Fehlerbehebung

**Widerruf nicht möglich.** bedeutet, dass der Server die Aktion nicht abgeschlossen hat. Ohne nutzbares Cookie oder mobiles Token kann die API **No active session** melden. Melden Sie sich auf dem vertrauten Gerät erneut an und wiederholen Sie die Prüfung.

Verschwindet Ihr aktuelles Gerät aus der Liste oder wird es abgemeldet, melden Sie sich wieder an. Prüfen Sie, ob die Aktion unerwartet aus einem anderen Browserprofil oder einer anderen App-Installation ausgelöst wurde.

## Erwartetes Ergebnis

Nach wirksamer Cache-Invalidierung bleiben nur das anfragende Gerät und direkt verknüpfte lokale Zugangsdaten nutzbar. Auf allen anderen aufgeführten Browser- und Mobilgeräten müssen Sie sich erneut authentifizieren.

## Weitere Anleitungen

- [Profileinstellungen ändern](/account/profile-settings)
- [Aktive Sitzungen prüfen](/account/sessions)
