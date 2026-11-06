---
{
  "articleId": "hc-api-key-last-used",
  "locale": "de",
  "revision": 1,
  "title": "Die letzte Nutzung eines dosya-API-Schlüssels prüfen",
  "summary": "Nutzen Sie Zuletzt verwendet bei API-Schlüsseln als groben Aktivitätshinweis und gleichen Sie ihn mit dem Client ab. Widerrufen Sie erst nach Bestätigung, dass die Zugangsdaten ungenutzt sind.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts, apps/api/src/lib/usage-throttle.unit.test.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API-Schlüssel letzte Nutzung",
    "API-Schlüsselaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
**Zuletzt verwendet** hilft beim Aufräumen von Zugangsdaten. Die Spalte ist ein verzögerter Aktivitätshinweis, kein Protokoll jeder Anfrage und kein Beleg, dass ein Client stillgelegt wurde.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Vier Schritte: genaue API-Schlüsselzeile finden, Einstellungen aufklappen, Zuletzt verwendet mit Clientnachweisen abgleichen und erst nach einer Ruhephase widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: genaue API-Schlüsselzeile finden, Einstellungen aufklappen, Zuletzt verwendet mit Clientnachweisen abgleichen und erst nach einer Ruhephase widerrufen. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Angaben der Tabelle

Öffnen Sie **Profil → API-Schlüssel**. Jede Zeile zeigt Name, Berechtigung, Protokolle, Bereich und Zuletzt verwendet. Aufgeklappt sehen Sie außerdem Erstellung, Gültigkeit, IP-Freigabeliste, aktive Zeiten und einen verdeckten Fingerabdruck.

**Nie** bedeutet, dass der Server keinen Wert `last_used_at` hat. **seit mindestens 90 Tagen ungenutzt** kennzeichnet die letzte Nutzung vor mehr als 90 Tagen. Wurden Zugangsdaten nie verwendet, wird stattdessen mit `created_at` verglichen.

## Schritte

1. Suchen Sie nach Namen oder verdecktem Präfix und klappen Sie die genaue Zeile auf. Beurteilen Sie keine nur ähnlich benannten Zugangsdaten.
2. Vergleichen Sie Berechtigung, Protokolle, Bereich, Erstellung, Gültigkeit und Schutzregeln mit dem Clientverzeichnis des Verantwortlichen.
3. Lesen Sie **Zuletzt verwendet** als ungefähren Zeitpunkt. Notieren Sie den Hinweis für mehr als 90 Tage ohne Nutzung.
4. Prüfen Sie aktuelle erwartete Aufrufe in den Clientprotokollen und der dosya-API-Schlüsselanalyse. Kopieren Sie das Geheimnis nicht in Diagnosen.
5. Deaktivieren oder ersetzen Sie die Zugangsdaten zuerst im Client. Beobachten Sie eine passende Ruhephase für geplante oder seltene Jobs.
6. Wählen Sie **Widerrufen** erst nach Klärung der Verantwortung. Bestätigen Sie den endgültigen Entzug und beobachten Sie unerwartete Ablehnungen des Clients.

## Warum der Wert verzögert sein kann

REST, SFTP, WebDAV und S3 aktualisieren `last_used_at` nach Möglichkeit im Hintergrund. SFTP läuft über seine klassifizierte Gateway-Anfrage durch REST-Middleware und berührt dasselbe Feld. Pro laufendem Worker-Isolat wird höchstens einmal je API-Schlüssel in 15 Minuten geschrieben. Eine Anfrage kann daher ohne sofortige Anzeigeänderung gelingen. Andere Isolate können in ihren eigenen Zeitfenstern schreiben.

Nutzen Sie Analyse oder Anwendungsnachweise für eine genaue Anfragehistorie. Zuletzt verwendet findet Kandidaten, beweist aber keine Nichtnutzung.

## Erwartetes Ergebnis

Jeder alte oder unerwartete API-Schlüssel hat einen geklärten Verantwortlichen und Clientnachweise. Widerrufene Einträge gehören nur zu bestätigten inaktiven oder bereits umgestellten Integrationen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zur letzten Nutzung eines API-Schlüssels: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zur letzten Nutzung eines API-Schlüssels: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
