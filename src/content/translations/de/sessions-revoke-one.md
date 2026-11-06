---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "de",
  "revision": 1,
  "title": "Eine unbekannte dosya-Sitzung beenden",
  "summary": "Melden Sie in der mobilen dosya-App unter Sitzungen ein unbekanntes Gerät ab. Ihr aktuelles Gerät und alle übrigen Sitzungen bleiben angemeldet.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts und packages/test-harness/tests/me-sessions.int.test.ts lokal geprüft und validiert. Dabei wurden keine Anfragen an Konten oder Dienste im Produktivbetrieb gestellt.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "einzelne dosya-Sitzung beenden",
    "unbekanntes Gerät abmelden",
    "mobile Sitzungen absichern",
    "Cloud-Speicher-Konto absichern"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Beenden Sie eine einzelne Sitzung, wenn Sie einen Eintrag nicht zuordnen können und Ihren übrigen angemeldeten Geräten vertrauen. In der aktuellen mobilen dosya-App ist dies bei jedem Eintrag außer dem aktuellen Gerät möglich. Im Web bietet die Seite **Aktive Sitzungen** derzeit nur **Alle anderen Sitzungen beenden**. Nutzen Sie für die gezielte Abmeldung die Sitzungsverwaltung in der mobilen App.

Die Liste enthält Browsersitzungen und Tokens der mobilen App. Die App kennzeichnet ihren eigenen Eintrag mit **Dieses Gerät** und blendet dort die Abmeldefunktion aus. Ihr aktuelles Gerät lässt sich somit nicht über diese Funktion abmelden.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Mobile Sitzungsverwaltung: ein unbekanntes Gerät erkennen und gezielt abmelden, ohne das aktuelle Gerät abzumelden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie anhand von Bezeichnung und Aktivität, welches Gerät Ihnen unbekannt ist. Verwenden Sie nur die Abmeldefunktion dieses Eintrags. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in der mobilen dosya-App **Profil → Sitzungen**.
2. Suchen Sie zuerst **Dieses Gerät**. Orientieren Sie sich an diesem vertrauten Eintrag.
3. Vergleichen Sie Gerätenamen und Metadaten der übrigen Einträge. Bei Browsern können dies Browser, gespeicherte Ortsangabe oder IP-Adresse und letzte Aktivität sein. App-Einträge nennen **dosya.dev app**.
4. Wählen Sie beim unbekannten Eintrag das Abmeldesymbol. Seine Bezeichnung für die Bedienungshilfen lautet **Sign out [device]**.
5. Warten Sie auf die Bestätigung **Gerät abgemeldet**.
6. Laden Sie die Liste neu. Der gewählte Eintrag sollte fehlen, während **Dieses Gerät** und andere vertraute Einträge erhalten bleiben.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Angaben zu aktiven Sitzungen, um ein unbekanntes Gerät von der vertrauten dosya-Anmeldung zu unterscheiden." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Gerät und letzte Aktivität zusammen. Ähnliche Gerätenamen können zu mehreren Browserprofilen gehören. <a href="/screenshots/sessions-review-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was auf dem ausgewählten Gerät geschieht

Beim Beenden einer Browsersitzung wird diese Sitzung gelöscht und ihr Authentifizierungs-Cache geleert. Beim Widerruf eines Smartphone-Tokens wird dessen gesamte Token-Familie widerrufen, einschließlich der damit erstellten Sitzungen, etwa für den Zugriff über die Dateien-Erweiterung. Das Gerät muss sich erneut anmelden, um auf geschützte Dateien oder Kontodaten zuzugreifen.

Der Server lehnt den Widerruf der Zugangsdaten der aktuellen Browser- oder App-Sitzung mit **Cannot revoke your current session. Use logout instead.** ab. Fehlt ein Eintrag oder wurde er bereits beendet, lautet die Antwort **Session not found**. Sitzungs-IDs gelten nur für das aktuelle Konto. Sitzungen anderer Konten werden daher ebenfalls als nicht gefunden gemeldet.

Die Abmeldung löscht keine bereits auf dem Gerät gespeicherten Downloads. Bei einem verlorenen oder gestohlenen Gerät ändern Sie zusätzlich Ihr Kontopasswort und prüfen Sie öffentliche Links, API-Schlüssel und verbundene Anwendungen.

## Fehlerbehebung

Zeigt die App **Sitzungen ließen sich nicht laden.**, wählen Sie **Erneut versuchen**. Fehlt im Web die gezielte Abmeldefunktion, lässt sich daraus kein besonderer Schutz dieses Eintrags ableiten. Nutzen Sie die mobile App oder im Web **Alle anderen Sitzungen beenden**.

Erscheint der Eintrag nach erfolgreicher Abmeldung erneut, hat sich die Person oder das Gerät wieder angemeldet. Behandeln Sie wiederholte unbekannte Anmeldungen als verdächtige Aktivität und sichern Sie die verwendete Anmeldemethode sofort ab.

## Erwartetes Ergebnis

Das gewählte Gerät verschwindet aus der Sitzungsliste und muss sich erneut anmelden. Ihr aktuelles Gerät und alle nicht ausgewählten Sitzungen bleiben aktiv.

## Weitere Anleitungen

- [Sitzungen prüfen](/account/sessions)
- [Bei verdächtigen Aktivitäten handeln](/account/suspicious-activity)