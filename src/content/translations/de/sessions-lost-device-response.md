---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "de",
  "revision": 1,
  "title": "Dosya nach dem Verlust eines angemeldeten Geräts sichern",
  "summary": "Sichern Sie Dosya bei Verlust von Telefon oder Rechner sofort von einem vertrauten Gerät aus: Passwort ändern, Zugangsdaten widerrufen und Zwei-Faktor-Schutz prüfen.",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/pages/api/me/sessions/[id].ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Der Passwortänderungs-Widerruf wurde um Cache-Ausbreitung und erhaltene verknüpfte Zugangsdaten des aufrufenden Geräts präzisiert. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/pages/api/me/password.ts geprüft. Die Prüfung nutzt jetzt die aktualisierte Sitzungsliste des vertrauten Geräts. Ablehnungstests erfolgen nur auf einem weiteren verfügbaren, kontrollierten Gerät. Zugriff auf die verlorene Hardware ist nicht nötig. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Aktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "Geräteverlust und Sitzungen absichern",
    "aktive Sitzungen verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
Nutzen Sie ein Gerät, das Sie noch kontrollieren. Eine Passwortänderung erhält die anfragenden und direkt verknüpften Zugangsdaten desselben Geräts. Andere Browser- und App-Zugangsdaten werden widerrufen; die Cache-Invalidierung beginnt. Andere Worker-Isolate oder Edge-Caches können kurzzeitig noch Zugriff erlauben. Laden Sie auf dem vertrauten Gerät **Profil → Sitzungen** neu. Die Zugangsdaten des verlorenen Geräts müssen fehlen. Wurde auch ein anderes noch kontrolliertes Gerät widerrufen, prüfen Sie dort nach wirksamer Invalidierung eine neue authentifizierte Anfrage. Setzen Sie keinen Zugriff auf die verlorene Hardware voraus.

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="Bei Geräteverlust: Passwort im vertrauten Browser ändern, Sitzungen widerrufen, Zwei-Faktor-Zugang ersetzen und Gerät fernlöschen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Behalten Sie den vertrauten Zugang, beenden Sie andere Dosya-Zugänge und ersetzen Sie den verlorenen Faktor. Kümmern Sie sich getrennt um lokale Dateikopien. <a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich in einem vertrauten Browser an. Lag die Authentifizierungs-App auf dem verlorenen Gerät, verwenden Sie einen unbenutzten Notfallcode.
2. Öffnen Sie **Profil → Passwort & 2FA → Passwort ändern**. Geben Sie das aktuelle und ein neues Passwort mit mindestens 8 Zeichen ein. Es muss sich vom bisherigen unterscheiden.
3. Prüfen Sie **Passwort geändert — Ihr Passwort wurde aktualisiert.** Dosya löscht andere Browsersitzungen, widerruft andere mobile Zugangsdaten und beginnt deren Cache-Invalidierung. Die anfragenden und direkt verknüpften lokalen Zugangsdaten bleiben erhalten.
4. Öffnen Sie **Profil → Sitzungen**. Bleibt mehr als ein Eintrag, wählen Sie **Alle anderen Sitzungen beenden** und warten Sie auf **Sitzungen widerrufen — Sie sind jetzt überall sonst abgemeldet.**
5. Richten Sie die Authentifizierungs-App bei verlorenem Telefon auf dem Ersatzgerät neu ein. Erstellen Sie nach bestätigtem Zugang neue Notfallcodes.
6. Prüfen Sie Sicherheitsmitteilungen zu Passwort-, Sitzungs-, Anmelde- oder E-Mail-Änderungen. Kontaktieren Sie den Support bei nicht von Ihnen vorgenommenen Identitätsänderungen.
7. Nutzen Sie für lokale Dateien die Fernsperr- und Löschwerkzeuge des Geräteherstellers. Dosya kann die Hardware nicht löschen.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Aktive Sitzungen mit zwei „Unknown device“-Zeilen, Firefox und Brisbane, einer „Current“-Markierung und „Revoke all other sessions“." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die Seite zeigt die Sammelaktion über zwei Einträgen für Browsersitzungen. Der untere ist mit „Current“ markiert. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Der Widerruf holt bereits auf das verlorene Gerät geladene Dateien nicht zurück. Nach wirksamer Cache-Invalidierung erlauben das gelöschte Cookie oder das widerrufene Token keine neue authentifizierte Anfrage.

## Erwartetes Ergebnis

Die vertraute Sitzung und direkt verknüpfte lokale Zugangsdaten bleiben angemeldet. Andere Browser- und App-Zugangsdaten sind widerrufen und fehlen in der aktualisierten Liste des vertrauten Geräts. Nach wirksamer Cache-Invalidierung erlauben ihre alten Zugangsdaten keine neuen Anfragen. Ein Test auf verlorener Hardware ist nicht nötig. Der Ersatz-Zwei-Faktor-Zugang funktioniert. Alte Notfallcodes gewähren nach der Neuerstellung keinen Zugriff mehr.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Andere Sitzungen widerrufen](/account/revoke-other-sessions)
