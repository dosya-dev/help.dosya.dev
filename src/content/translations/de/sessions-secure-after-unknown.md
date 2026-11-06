---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "de",
  "revision": 1,
  "title": "Das Konto nach einer unbekannten Sitzung sichern",
  "summary": "Sichern Sie bei einer unbekannten Dosya-Sitzung die Hinweise. Ändern Sie das Passwort, widerrufen Sie andere Zugangsdaten und prüfen Sie die Sicherheit Ihrer Kontoidentität.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/notifications/catalog.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Die Absicherung durch Passwortänderung wurde um erhaltene Verknüpfungen des aufrufenden Geräts und die Cache-Ausbreitung präzisiert. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Konto nach unbekannter Sitzung sichern",
    "Kontositzungen und Sicherheit prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Eine unbekannte Sitzung kann bedeuten, dass jemand ein gültiges Cookie oder mobiles Erneuerungstoken hat. Arbeiten Sie auf einem vertrauten Gerät. Sichern Sie vor dem Zugriffsentzug die Benachrichtigung oder Sitzungsdetails.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Bei unbekannter Sitzung: Geräte- und IP-Hinweise sichern, Passwort ändern, andere Sitzungen widerrufen und Zwei-Faktor-Schutz prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sichern Sie die Angaben des verdächtigen Eintrags, bevor Sie andere Zugänge beenden und Änderungen an Identität und Anmeldefaktoren prüfen. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Sichern Sie Geräte- und Browser-/App-Bezeichnung, vorhandene geografische Angaben oder IP sowie die Zeitangabe des fremden Eintrags. Bewahren Sie E-Mails mit **New sign-in from …** auf. Sie enthalten einen absoluten Zeitpunkt und weiteren Kontext.
2. Prüfen Sie mögliche Erklärungen: VPN, Reise, anderes Browserprofil oder neu installierte App. Verwerfen Sie den Verdacht nicht allein wegen einer bekannten Stadt.
3. Öffnen Sie **Profil → Passwort & 2FA → Passwort ändern**. Wählen Sie ein neues Passwort mit mindestens 8 Zeichen, das sich vom bisherigen unterscheidet.
4. Die Änderung erhält Ihren aktuellen Zugang und direkt verknüpfte lokale Zugangsdaten. Andere Web- und App-Zugänge werden widerrufen; die Cache-Invalidierung beginnt. Prüfen Sie die Meldung **Passwort geändert**. Andere Worker-Isolate oder Edge-Caches können kurzzeitig noch Zugriff erlauben. Prüfen Sie nach wirksamer Invalidierung ein anderes Gerät unter Ihrer Kontrolle mit einer neuen authentifizierten Anfrage.
5. Öffnen Sie **Profil → Sitzungen**. Bleibt ein unerwarteter Eintrag, wählen Sie **Alle anderen Sitzungen beenden**.
6. Prüfen Sie **Profil → Identität** auf E-Mail-Änderungen und **Passwort & 2FA** auf nicht von Ihnen veranlasste Methodenwechsel oder neu erstellte Notfallcodes.
7. Kontaktieren Sie den Support, wenn die Konto-E-Mail geändert wurde, Sie das aktuelle Gerät nicht verifizieren können oder verdächtige Aktivität weitergeht.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Aktive Sitzungen mit zwei „Unknown device“-Firefox-Zeilen: Brisbane, IP-Adressen, „active now“ und „Current“ in der unteren Zeile." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die Liste zeigt zum Vergleich beider Sitzungen Browser, Stadt, IP, Aktivitätstext und „Current“-Markierung. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Eine Passwortänderung löscht keine vom Eindringling heruntergeladenen Daten. Sie macht keine Dateiänderungen oder Freigaben rückgängig. Prüfen Sie die Workspace-Aktivität getrennt, wenn mit den Zugangsdaten schon Aktionen möglich waren.

## Erwartetes Ergebnis

Nach wirksamer Cache-Invalidierung sind nur der vertraute Browser-/App-Zugang und direkt verknüpfte lokale Zugangsdaten aktiv. Passwort und Zwei-Faktor-Einstellungen entsprechen Ihrer Auswahl. Verpflichtende Sicherheits-E-Mails dokumentieren die Maßnahmen. Melden Sie Probleme mit der Datenkontrolle anhand der gesicherten Geräte-, IP- und Zeitangaben.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Verdächtige Aktivitäten melden](/account/suspicious-activity)
