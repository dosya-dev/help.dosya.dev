---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "de",
  "revision": 1,
  "title": "Zeitangaben zu Sitzungen vergleichen",
  "summary": "Vergleichen Sie Erstellungszeiten von Browsersitzungen und letzte mobile Nutzung. Ordnen Sie Geräte anhand der Zeitangaben zu, ohne daraus laufende Aktivität abzuleiten.",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/auth.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Die Deutung von active now wurde korrigiert: formatTimeAgo zeigt dies auch bei nicht aktuellen Einträgen unter 60 Sekunden. Current kennzeichnet den Aufrufenden. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "Aktivitätszeiten von Sitzungen vergleichen",
    "aktive Sitzungen verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
Die Zeitangaben unter **Aktive Sitzungen** messen nicht einheitlich die letzte Aktivität. Browserzeilen beziehen sich auf den Erstellungszeitpunkt der Sitzung. Mobile Zeilen beziehen sich auf die gespeicherte letzte Nutzung, ersatzweise auf den Erstellungszeitpunkt. Aktuelle Zugangsdaten zeigen immer **active now**.

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="Zeitangaben unterscheiden: Erstellung der Browsersitzung, letzte mobile Nutzung, „active now“ und Datum nach sieben Tagen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Suchen Sie zuerst nach „Aktuell“. Deuten Sie die Zeitangaben von Browser und App dann anhand ihrer unterschiedlichen Serverfelder. <a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Sitzungen** und suchen Sie vor dem Zeitvergleich nach **Aktuell**.
2. Browserzeilen zeigen Browser, gespeicherte geografische Angabe, gespeicherte IP und Zeitangabe. Mobile Zeilen zeigen **dosya.dev app** und die Zeitangabe, ohne Browser- oder geografische Felder.
3. Prüfen Sie mit **Aktuell**, welche Zugangsdaten diese Anfrage gestellt haben. **active now** allein belegt das nicht: Es erscheint auch bei nicht aktuellen Browsersitzungen, die vor weniger als einer Minute erstellt wurden, oder mobilen Tokens mit gespeicherter Aktivität vor weniger als einer Minute.
4. Browserzeiten bedeuten: „So lange liegt die Erstellung der Sitzung zurück.“ Sie ändern sich nicht bei jedem Klick. Auch ein alter Browsereintrag kann noch genutzt werden.
5. Nicht aktuelle mobile Zeitangaben beziehen sich auf die letzte gespeicherte Token-Nutzung, ersatzweise auf die Anmeldung.
6. Vergleichen Sie Zeitangabe, eigene Anmeldungen und Gerätetyp. Browsersitzungen enden nach 30 Tagen. Mobile Zugriffstokens gelten 1 Stunde und können ohne Widerruf innerhalb eines 60-Tage-Fensters erneuert werden.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sitzungsliste mit zwei „Unknown device“-Browserzeilen: Firefox, Brisbane, IP-Angaben, „active now“ und „Current“." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die sichtbare Liste zeigt neben beiden Browsereinträgen Firefox, Brisbane, eine IP-Adresse und „active now“. Die zweite Zeile trägt zudem „Current“. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Die Anzeige rundet auf volle Minuten, Stunden oder Tage ab. Nach sieben Tagen erscheint ein Kalenderdatum. Laden Sie die Seite neu, bevor Sie einen Grenzwert für eine Sicherheitsentscheidung verwenden.

## Erwartetes Ergebnis

Sie können jede Zeitangabe erklären und verwechseln die Erstellung einer Browsersitzung nicht mit dauernder Aktivität. Behandeln Sie fremde Einträge weiterhin als unbekannte Zugangsdaten: Ändern Sie das Passwort und widerrufen Sie andere Sitzungen.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Andere Sitzungen widerrufen](/account/revoke-other-sessions)
